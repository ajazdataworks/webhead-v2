import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaCloudUploadAlt,
  FaCopy,
  FaExclamationCircle,
  FaExternalLinkAlt,
  FaEye,
  FaEyeSlash,
  FaImage,
  FaKey,
  FaLock,
  FaMagic,
  FaPlusCircle,
  FaShieldAlt,
  FaTrashAlt,
} from "react-icons/fa";
import Container from "../components/common/Container";
import logo from "../assets/images/webhead-logo.png";

const GRADE_PRESETS = [
  "Grade A+",
  "Grade A",
  "Distinction",
  "Merit",
  "First Class",
];

const DIVISION_PRESETS = [
  "Enterprise Division",
  "Webhead Academy",
  "Applied AI Research Division",
  "Executive Training Division",
];

function getTodayFormatted() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yy = String(now.getFullYear()).slice(-2);
  return `${dd}-${mm}-${yy}`;
}

function generateRandomCertId() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  const yy = String(new Date().getFullYear()).slice(-2);
  return `WH${yy}${code}`;
}

function optimizeCertificateImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const originalDataUrl = String(reader.result || "");

      // Keep small images (< 420 KB) untouched at original quality
      if (file.size <= 420 * 1024) {
        resolve({
          dataUrl: originalDataUrl,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
        });
        return;
      }

      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const maxWidth = 1600;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.9;
        let dataUrl = canvas.toDataURL("image/jpeg", quality);

        while (dataUrl.length > 850000 && quality > 0.62) {
          quality -= 0.08;
          dataUrl = canvas.toDataURL("image/jpeg", quality);
        }

        const approxBytes = Math.round((dataUrl.length * 3) / 4);
        resolve({
          dataUrl,
          sizeKb: Math.max(1, Math.round(approxBytes / 1024)),
        });
      };
      img.src = originalDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

const IssueCertificate = () => {
  const fileInputRef = useRef(null);

  const [adminSecret, setAdminSecret] = useState("");
  const [showSecret, setShowSecret] = useState(false);

  const [certificateId, setCertificateId] = useState("");
  const [candidateName, setCandidateName] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [grade, setGrade] = useState("Grade A");
  const [issueDate, setIssueDate] = useState(getTodayFormatted());
  const [division, setDivision] = useState("Enterprise Division");

  const [certificateImage, setCertificateImage] = useState("");
  const [imageMeta, setImageMeta] = useState(null);
  const [processingImage, setProcessingImage] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [latestIssued, setLatestIssued] = useState(null);
  const [sessionIssued, setSessionIssued] = useState([]);
  const [copiedId, setCopiedId] = useState("");

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Issue Certificate | Webhead Admin";

    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  const buildVerifyUrl = (id) =>
    `${window.location.origin}/verify?id=${encodeURIComponent(id)}`;

  const handleCopyLink = async (id) => {
    try {
      await navigator.clipboard.writeText(buildVerifyUrl(id));
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleImageFile = async (file) => {
    if (!file) return;

    if (!/^image\/(png|jpeg|jpg|webp)$/i.test(file.type)) {
      setError("Please upload a PNG, JPG, or WebP certificate image.");
      return;
    }

    setError("");
    setProcessingImage(true);
    try {
      const { dataUrl, sizeKb } = await optimizeCertificateImage(file);
      setCertificateImage(dataUrl);
      setImageMeta({ name: file.name, sizeKb });
    } catch (err) {
      setError(err.message || "Failed to process certificate image.");
    } finally {
      setProcessingImage(false);
    }
  };

  const handleClearImage = () => {
    setCertificateImage("");
    setImageMeta(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLatestIssued(null);

    if (!adminSecret.trim()) {
      setError("Please enter your CERT_ADMIN_SECRET passphrase.");
      return;
    }

    const cleanId = certificateId
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9-]/g, "");

    if (cleanId.length < 4) {
      setError(
        "Certificate ID must be at least 4 alphanumeric characters (A-Z, 0-9, or -)."
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": adminSecret.trim(),
        },
        body: JSON.stringify({
          certificateId: cleanId,
          candidateName: candidateName.trim(),
          courseTitle: courseTitle.trim(),
          grade: grade.trim() || "Grade A",
          issueDate: issueDate.trim(),
          division: division.trim() || "Enterprise Division",
          certificateImage,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || !result?.success || !result?.certificate) {
        if (response.status === 401) {
          throw new Error(
            "Invalid admin passphrase. Check that CERT_ADMIN_SECRET is saved in Vercel and matches exactly."
          );
        }
        throw new Error(
          result?.message || "Unable to issue certificate. Please try again."
        );
      }

      const issued = result.certificate;
      setLatestIssued(issued);
      setSessionIssued((prev) => [
        issued,
        ...prev.filter((item) => item.certificateId !== issued.certificateId),
      ]);

      setCertificateId("");
      setCandidateName("");
      setCourseTitle("");
      handleClearImage();
    } catch (err) {
      setError(err.message || "Something went wrong while saving.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLockSession = () => {
    setAdminSecret("");
    setShowSecret(false);
    setLatestIssued(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFE9E1] via-[#F7F3ED] to-[#EAE1D6] pt-[118px] pb-16 sm:pt-[124px]">
      {/* Executive Navy Admin Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0B1730] via-[#0F274A] to-[#0369A1] py-8 text-white shadow-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
        />
        <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Webhead Technologies"
              className="h-12 w-auto rounded-xl bg-white/95 p-1.5 object-contain shadow-sm"
            />
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-sky-200">
                <FaShieldAlt className="text-[#F26522]" />
                Private Admin Desk
              </span>
              <h1 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                Issue &amp; Upload Official Certificate
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/verify"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20"
            >
              <span>Open /verify Portal</span>
              <FaExternalLinkAlt className="text-[10px]" />
            </Link>

            {adminSecret && (
              <button
                type="button"
                onClick={handleLockSession}
                className="inline-flex items-center gap-1.5 rounded-xl border border-orange-300/40 bg-[#F26522]/90 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#EA580C]"
              >
                <FaLock className="text-[10px]" />
                <span>Lock</span>
              </button>
            )}
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <div className="mx-auto max-w-3xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white shadow-[0_18px_45px_rgba(74,50,34,0.09)]"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1730] via-[#0369A1] to-[#F26522]" />

            <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
              {/* Passphrase Section */}
              <div className="rounded-xl border border-sky-200 bg-[#F4FAFF] p-4">
                <label
                  htmlFor="admin-secret"
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0369A1]"
                >
                  <FaKey className="text-[#F26522]" />
                  Admin Passphrase (CERT_ADMIN_SECRET) *
                </label>

                <div className="relative mt-2">
                  <input
                    id="admin-secret"
                    type={showSecret ? "text" : "password"}
                    value={adminSecret}
                    onChange={(e) => setAdminSecret(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your Vercel CERT_ADMIN_SECRET passphrase"
                    className="w-full rounded-xl border border-sky-200 bg-white py-2.5 pl-3.5 pr-11 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:ring-2 focus:ring-sky-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecret((prev) => !prev)}
                    aria-label={
                      showSecret ? "Hide passphrase" : "Show passphrase"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-[#0369A1]"
                  >
                    {showSecret ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <p className="mt-1.5 text-[11px] text-slate-500">
                  Validated directly against Vercel server environment
                  variables. Submitting an existing Certificate ID updates it
                  immediately.
                </p>
              </div>

              {/* Certificate ID + Date */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cert-id"
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Certificate ID *
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="cert-id"
                      type="text"
                      value={certificateId}
                      onChange={(e) =>
                        setCertificateId(
                          e.target.value
                            .toUpperCase()
                            .replace(/[^A-Z0-9-]/g, "")
                        )
                      }
                      required
                      maxLength={32}
                      placeholder="e.g. BKPS38FY2"
                      className="min-w-0 flex-1 rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 font-mono text-sm font-bold uppercase tracking-wider text-[#0B1730] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                    />
                    <button
                      type="button"
                      onClick={() => setCertificateId(generateRandomCertId())}
                      title="Generate unique Certificate ID"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-200 bg-[#DFF2FF] px-3 py-2.5 text-xs font-bold text-[#0369A1] transition hover:bg-[#0369A1] hover:text-white"
                    >
                      <FaMagic className="text-[11px]" />
                      <span>Generate</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="issue-date"
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Issue Date *
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="issue-date"
                      type="text"
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                      required
                      maxLength={40}
                      placeholder="e.g. 12-10-26"
                      className="min-w-0 flex-1 rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                    />
                    <button
                      type="button"
                      onClick={() => setIssueDate(getTodayFormatted())}
                      className="shrink-0 rounded-xl border border-[#D4C6B6] bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#F26522] hover:text-[#F26522]"
                    >
                      Today
                    </button>
                  </div>
                </div>
              </div>

              {/* Candidate Name */}
              <div>
                <label
                  htmlFor="candidate-name"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Candidate Full Name *
                </label>
                <input
                  id="candidate-name"
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  required
                  maxLength={100}
                  placeholder="e.g. Dr Fatima Amer Jid Almahri"
                  className="w-full rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                />
              </div>

              {/* Course / Program Title */}
              <div>
                <label
                  htmlFor="course-title"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Program / Certification Title *
                </label>
                <input
                  id="course-title"
                  type="text"
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  required
                  maxLength={140}
                  placeholder="e.g. Business Analyst using Power BI"
                  className="w-full rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                />
              </div>

              {/* Grade & Issuing Division */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cert-grade"
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Grade / Achievement
                  </label>
                  <input
                    id="cert-grade"
                    type="text"
                    list="grade-presets"
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    maxLength={40}
                    placeholder="Grade A"
                    className="w-full rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                  />
                  <datalist id="grade-presets">
                    {GRADE_PRESETS.map((preset) => (
                      <option key={preset} value={preset} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label
                    htmlFor="cert-division"
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    Issuing Division
                  </label>
                  <input
                    id="cert-division"
                    type="text"
                    list="division-presets"
                    value={division}
                    onChange={(e) => setDivision(e.target.value)}
                    maxLength={60}
                    placeholder="Enterprise Division"
                    className="w-full rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                  />
                  <datalist id="division-presets">
                    {DIVISION_PRESETS.map((preset) => (
                      <option key={preset} value={preset} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Certificate Image Upload Box */}
              <div className="rounded-2xl border border-dashed border-[#C9B9A6] bg-[#FAF8F5] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="cert-image-upload"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#0B1730]"
                  >
                    <FaImage className="text-[#F26522]" />
                    Upload Certificate Image (PNG / JPG / WebP — Recommended)
                  </label>

                  {certificateImage && (
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-[11px] font-bold text-red-700 transition hover:bg-red-50"
                    >
                      <FaTrashAlt className="text-[10px]" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  id="cert-image-upload"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={(e) => handleImageFile(e.target.files?.[0])}
                  className="hidden"
                />

                {!certificateImage ? (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={processingImage}
                    className="mt-3 flex w-full flex-col items-center justify-center rounded-xl border border-[#DFD3C5] bg-white px-4 py-6 text-center transition hover:border-[#F26522] hover:bg-orange-50/40"
                  >
                    <FaCloudUploadAlt className="text-3xl text-[#0369A1]" />
                    <span className="mt-2 text-xs font-bold text-slate-800 sm:text-sm">
                      {processingImage
                        ? "Optimizing certificate image..."
                        : "Click to select your generated certificate image"}
                    </span>
                    <span className="mt-1 text-[11px] text-slate-500">
                      Automatically optimized for fast viewing &amp; crisp
                      candidate downloads on /verify
                    </span>
                  </button>
                ) : (
                  <div className="mt-3 space-y-2.5">
                    <div className="overflow-hidden rounded-xl border border-[#C9B9A6] bg-white p-2 shadow-xs">
                      <img
                        src={certificateImage}
                        alt="Uploaded certificate preview"
                        className="mx-auto max-h-72 w-auto rounded-lg object-contain"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                      <span className="font-semibold text-emerald-700">
                        ✓ Ready to publish ({imageMeta?.name} •{" "}
                        {imageMeta?.sizeKb} KB)
                      </span>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="font-bold text-[#0369A1] underline hover:text-[#F26522]"
                      >
                        Replace image
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Error Banner */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800 sm:text-sm"
                >
                  <FaExclamationCircle className="mt-0.5 shrink-0 text-[#C81E2B]" />
                  <span>{error}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting || processingImage}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_24px_rgba(242,101,34,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(242,101,34,0.42)] disabled:opacity-60"
              >
                <FaPlusCircle className="text-sm" />
                <span>
                  {submitting
                    ? "Uploading & Saving Certificate..."
                    : "Issue & Save Certificate"}
                </span>
              </button>
            </form>
          </motion.div>

          {/* Immediate Success Card */}
          {latestIssued && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-700">
                  <FaCheckCircle />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-base font-bold text-slate-900">
                    Certificate Live &amp; Verifiable!
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                    <strong className="text-slate-900">
                      {latestIssued.candidateName}
                    </strong>{" "}
                    — {latestIssued.courseTitle} ({latestIssued.grade}) •{" "}
                    <span className="font-mono font-bold text-[#0369A1]">
                      {latestIssued.certificateId}
                    </span>
                  </p>

                  <div className="mt-3 rounded-xl border border-slate-200 bg-[#FAF8F5] px-3.5 py-2 font-mono text-xs text-slate-700 break-all">
                    {buildVerifyUrl(latestIssued.certificateId)}
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(latestIssued.certificateId)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0369A1] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0B1730]"
                    >
                      <FaCopy className="text-[11px]" />
                      <span>
                        {copiedId === latestIssued.certificateId
                          ? "Link Copied!"
                          : "Copy Candidate Link"}
                      </span>
                    </button>

                    <Link
                      to={`/verify?id=${encodeURIComponent(
                        latestIssued.certificateId
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-orange-300 bg-orange-50 px-4 py-2 text-xs font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                    >
                      <span>View &amp; Download Certificate</span>
                      <FaExternalLinkAlt className="text-[10px]" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Session Issued Log */}
          {sessionIssued.length > 0 && (
            <div className="rounded-2xl border border-[#C9B9A6] bg-white p-5 shadow-xs">
              <h3 className="font-display text-sm font-bold text-[#0B1730]">
                Issued in This Session ({sessionIssued.length})
              </h3>

              <div className="mt-3 divide-y divide-slate-100">
                {sessionIssued.map((item) => (
                  <div
                    key={item.certificateId}
                    className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 sm:text-sm">
                        {item.candidateName}{" "}
                        <span className="ml-1 rounded-md bg-sky-50 px-2 py-0.5 font-mono text-[11px] text-[#0369A1]">
                          {item.certificateId}
                        </span>
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {item.courseTitle} • {item.grade} • {item.issueDate}
                        {item.certificateImage ? " • Custom Image Attached" : ""}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(item.certificateId)}
                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                      >
                        {copiedId === item.certificateId
                          ? "Copied!"
                          : "Copy Link"}
                      </button>

                      <Link
                        to={`/verify?id=${encodeURIComponent(
                          item.certificateId
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default IssueCertificate;