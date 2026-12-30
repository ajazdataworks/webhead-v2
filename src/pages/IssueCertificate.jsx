import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaCheckCircle,
  FaChevronDown,
  FaChevronUp,
  FaClock,
  FaCopy,
  FaDownload,
  FaEdit,
  FaExclamationCircle,
  FaExternalLinkAlt,
  FaEye,
  FaEyeSlash,
  FaKey,
  FaLock,
  FaPlusCircle,
  FaSearch,
  FaShieldAlt,
  FaSyncAlt,
  FaTimes,
} from "react-icons/fa";
import Container from "../components/common/Container";
import logo from "../assets/images/webhead-logo.png";
import {
  formatDurationSummary,
  renderCertificateDataUrl,
} from "../utils/certificateRenderer";

function getTodayFormatted() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yy = String(now.getFullYear()).slice(-2);
  return `${dd}-${mm}-${yy}`;
}

function formatDatePickerToDisplay(isoDate) {
  const parts = String(isoDate || "").split("-");
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0].slice(-2)}`;
}

const IssueCertificate = () => {
  const formTopRef = useRef(null);

  const [adminSecret, setAdminSecret] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  // Core Flexible Inputs
  const [candidateName, setCandidateName] = useState("");
  const [courseTitle, setCourseTitle] = useState("");
  const [issueDate, setIssueDate] = useState(getTodayFormatted());

  // Course Duration Mode: "monthly" (Starting Date + Total Days) | "crash" (Start - End + Total Hours)
  const [durationType, setDurationType] = useState("monthly");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [totalDays, setTotalDays] = useState("30");
  const [totalHours, setTotalHours] = useState("");

  // Auto-Generated / Optional Overrides
  const [editingId, setEditingId] = useState("");
  const [showOptional, setShowOptional] = useState(false);
  const [grade, setGrade] = useState("Grade A");
  const [division, setDivision] = useState("Enterprise Division");

  // Live Preview & Status
  const [previewUrl, setPreviewUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [latestSaved, setLatestSaved] = useState(null);

  // Persistent Backend Directory
  const [certificates, setCertificates] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState("");
  const [downloadingId, setDownloadingId] = useState("");

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Certificate Studio | Webhead Admin";

    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  // Live debounced certificate preview as you type
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const url = await renderCertificateDataUrl({
        certificateId: editingId || "AUTO-ID",
        candidateName: candidateName.trim() || "Candidate Full Name",
        courseTitle: courseTitle.trim() || "Course / Program Title",
        issueDate: issueDate.trim() || getTodayFormatted(),
        grade: grade.trim() || "Grade A",
        division: division.trim() || "Enterprise Division",
        durationType,
        startDate: startDate.trim(),
        endDate: durationType === "crash" ? endDate.trim() : "",
        totalDays: durationType === "monthly" ? totalDays.trim() : "",
        totalHours: durationType === "crash" ? totalHours.trim() : "",
      });
      if (!cancelled) {
        setPreviewUrl(url);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [
    editingId,
    candidateName,
    courseTitle,
    issueDate,
    grade,
    division,
    durationType,
    startDate,
    endDate,
    totalDays,
    totalHours,
  ]);

  const buildVerifyUrl = (id) =>
    `${window.location.origin}/verify?id=${encodeURIComponent(id)}`;

  const fetchCertificateDirectory = async (secretValue) => {
    setLoadingList(true);
    try {
      const res = await fetch("/api/verify?list=1", {
        headers: { "x-admin-secret": secretValue.trim() },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success) {
        throw new Error(
          res.status === 401
            ? "Invalid admin passphrase. Please check CERT_ADMIN_SECRET in Vercel."
            : data?.message || "Unable to load certificates."
        );
      }
      setCertificates(
        Array.isArray(data.certificates) ? data.certificates : []
      );
      return true;
    } catch (err) {
      setError(err.message || "Unable to connect to backend.");
      return false;
    } finally {
      setLoadingList(false);
    }
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!adminSecret.trim()) {
      setError("Please enter your CERT_ADMIN_SECRET passphrase.");
      return;
    }
    setError("");
    setUnlocking(true);
    const ok = await fetchCertificateDirectory(adminSecret);
    if (ok) {
      setUnlocked(true);
    }
    setUnlocking(false);
  };

  const handleLock = () => {
    setUnlocked(false);
    setAdminSecret("");
    setShowSecret(false);
    setCertificates([]);
    setLatestSaved(null);
    setEditingId("");
    setError("");
  };

  const handleResetToNew = () => {
    setEditingId("");
    setCandidateName("");
    setCourseTitle("");
    setIssueDate(getTodayFormatted());
    setDurationType("monthly");
    setStartDate("");
    setEndDate("");
    setTotalDays("30");
    setTotalHours("");
    setGrade("Grade A");
    setDivision("Enterprise Division");
    setShowOptional(false);
    setError("");
  };

  const handleStartEdit = (cert) => {
    setEditingId(cert.certificateId);
    setCandidateName(cert.candidateName || "");
    setCourseTitle(cert.courseTitle || "");
    setIssueDate(cert.issueDate || getTodayFormatted());

    const detectedType =
      cert.durationType === "crash"
        ? "crash"
        : cert.durationType === "monthly"
        ? "monthly"
        : cert.totalHours
        ? "crash"
        : "monthly";
    setDurationType(detectedType);
    setStartDate(cert.startDate || "");
    setEndDate(cert.endDate || "");
    setTotalDays(cert.totalDays || (detectedType === "monthly" ? "30" : ""));
    setTotalHours(cert.totalHours || "");

    setGrade(cert.grade || "Grade A");
    setDivision(cert.division || "Enterprise Division");
    setLatestSaved(null);
    setError("");
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLatestSaved(null);

    if (!candidateName.trim() || !courseTitle.trim() || !issueDate.trim()) {
      setError("Please enter Candidate Name, Course Title, and Date of Issue.");
      return;
    }

    if (durationType === "monthly" && (!startDate.trim() || !totalDays.trim())) {
      setError("Please enter Starting Date and Total Days for the course.");
      return;
    }

    if (
      durationType === "crash" &&
      (!startDate.trim() || !endDate.trim() || !totalHours.trim())
    ) {
      setError(
        "Please enter Start Date, End Date, and Total Hours for the Crash Course."
      );
      return;
    }

    setSubmitting(true);

    try {
      const isEdit = Boolean(editingId);
      const response = await fetch("/api/verify", {
        method: isEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": adminSecret.trim(),
        },
        body: JSON.stringify({
          ...(isEdit ? { certificateId: editingId } : {}),
          candidateName: candidateName.trim(),
          courseTitle: courseTitle.trim(),
          issueDate: issueDate.trim(),
          grade: grade.trim() || "Grade A",
          division: division.trim() || "Enterprise Division",
          durationType,
          startDate: startDate.trim(),
          endDate: durationType === "crash" ? endDate.trim() : "",
          totalDays: durationType === "monthly" ? totalDays.trim() : "",
          totalHours: durationType === "crash" ? totalHours.trim() : "",
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result?.success || !result?.certificate) {
        throw new Error(
          result?.message || "Unable to save certificate. Please try again."
        );
      }

      const savedCert = result.certificate;
      setLatestSaved({ ...savedCert, wasUpdated: isEdit });
      setCertificates((prev) => [
        savedCert,
        ...prev.filter((item) => item.certificateId !== savedCert.certificateId),
      ]);

      handleResetToNew();
    } catch (err) {
      setError(err.message || "Something went wrong while saving.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadCert = async (cert) => {
    if (!cert || downloadingId) return;
    setDownloadingId(cert.certificateId);
    try {
      const dataUrl = await renderCertificateDataUrl(cert);
      const link = document.createElement("a");
      link.download = `Webhead-Certificate-${cert.certificateId}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloadingId("");
    }
  };

  const handleCopyLink = async (id) => {
    try {
      await navigator.clipboard.writeText(buildVerifyUrl(id));
      setCopiedId(id);
      setTimeout(() => setCopiedId(""), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return certificates;
    return certificates.filter(
      (c) =>
        c.certificateId?.toLowerCase().includes(q) ||
        c.candidateName?.toLowerCase().includes(q) ||
        c.courseTitle?.toLowerCase().includes(q)
    );
  }, [certificates, searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFE9E1] via-[#F7F3ED] to-[#EAE1D6] pt-[130px] pb-16 sm:pt-[138px]">
      {/* Executive Navy Admin Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0B1730] via-[#0F274A] to-[#0369A1] py-7 text-white shadow-md">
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
                Webhead Certificate Studio
              </span>
              <h1 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                Auto-Generate, Store &amp; Edit Certificates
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

            {unlocked && (
              <button
                type="button"
                onClick={handleLock}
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
        {!unlocked ? (
          /* Single-Step Admin Unlock Screen */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white shadow-[0_18px_45px_rgba(74,50,34,0.09)]"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1730] via-[#0369A1] to-[#F26522]" />
            <form onSubmit={handleUnlock} className="space-y-4 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                <FaKey className="text-[#F26522]" />
                <span>Admin Passphrase Required</span>
              </div>

              <p className="text-sm text-slate-600">
                Enter your Vercel{" "}
                <code className="font-mono font-bold">CERT_ADMIN_SECRET</code>{" "}
                passphrase once to auto-generate certificates and edit existing
                records.
              </p>

              <div className="relative">
                <input
                  type={showSecret ? "text" : "password"}
                  value={adminSecret}
                  onChange={(e) => setAdminSecret(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="Enter admin passphrase..."
                  className="w-full rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] py-3 pl-4 pr-11 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                />
                <button
                  type="button"
                  onClick={() => setShowSecret((prev) => !prev)}
                  aria-label={showSecret ? "Hide passphrase" : "Show passphrase"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-[#0369A1]"
                >
                  {showSecret ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800"
                >
                  <FaExclamationCircle className="mt-0.5 shrink-0 text-[#C81E2B]" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={unlocking}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
              >
                <FaKey className="text-xs" />
                <span>
                  {unlocking ? "Verifying..." : "Unlock Certificate Studio"}
                </span>
              </button>
            </form>
          </motion.div>
        ) : (
          /* Unlocked Studio */
          <div ref={formTopRef} className="space-y-8">
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              {/* LEFT: Certificate Generator / Editor Form */}
              <div className="overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white shadow-[0_18px_45px_rgba(74,50,34,0.09)] lg:col-span-5">
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${
                    editingId
                      ? "from-amber-500 via-[#F26522] to-amber-500"
                      : "from-[#0B1730] via-[#0369A1] to-[#F26522]"
                  }`}
                />

                <form onSubmit={handleSubmit} className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-base font-bold text-[#0B1730]">
                        {editingId
                          ? `Edit Certificate (${editingId})`
                          : "New Certificate"}
                      </h2>
                      <p className="text-xs text-slate-500">
                        {editingId
                          ? "Update details below — ID & verify link stay unchanged."
                          : "ID, logo, signature & backend storage are automatic."}
                      </p>
                    </div>

                    {editingId && (
                      <button
                        type="button"
                        onClick={handleResetToNew}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                      >
                        <FaTimes className="text-[10px]" />
                        <span>Cancel</span>
                      </button>
                    )}
                  </div>

                  {/* 1. Candidate Name */}
                  <div>
                    <label
                      htmlFor="candidate-name"
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      1. Candidate Name *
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

                  {/* 2. Course Title */}
                  <div>
                    <label
                      htmlFor="course-title"
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      2. Course Title *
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

                  {/* 3. Course Duration Format Selector */}
                  <div className="rounded-xl border border-[#D9CBB9] bg-[#FAF7F2] p-3.5">
                    <span className="block text-xs font-bold text-[#0B1730]">
                      3. Course Duration Format *
                    </span>

                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDurationType("monthly")}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          durationType === "monthly"
                            ? "border-[#0369A1] bg-[#0369A1] text-white shadow-xs"
                            : "border-[#D4C6B6] bg-white text-slate-700 hover:border-[#0369A1]"
                        }`}
                      >
                        <FaCalendarAlt className="text-[11px]" />
                        <span>Month-Long (Days)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDurationType("crash")}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          durationType === "crash"
                            ? "border-[#F26522] bg-[#F26522] text-white shadow-xs"
                            : "border-[#D4C6B6] bg-white text-slate-700 hover:border-[#F26522]"
                        }`}
                      >
                        <FaClock className="text-[11px]" />
                        <span>Crash Course (Hours)</span>
                      </button>
                    </div>

                    {/* Conditional Inputs for Month-Long Course (Days) */}
                    {durationType === "monthly" && (
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="monthly-start-date"
                            className="mb-1 block text-[11px] font-bold text-slate-700"
                          >
                            Starting Date *
                          </label>
                          <div className="flex gap-1.5">
                            <input
                              id="monthly-start-date"
                              type="text"
                              value={startDate}
                              onChange={(e) => setStartDate(e.target.value)}
                              required
                              maxLength={40}
                              placeholder="DD-MM-YY"
                              className="min-w-0 flex-1 rounded-lg border border-[#C9B9A6] bg-white px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-[#0369A1]"
                            />
                            <input
                              type="date"
                              aria-label="Pick starting date"
                              onChange={(e) => {
                                if (e.target.value) {
                                  setStartDate(
                                    formatDatePickerToDisplay(e.target.value)
                                  );
                                }
                              }}
                              className="w-9 shrink-0 cursor-pointer rounded-lg border border-[#C9B9A6] bg-white px-1 text-xs outline-none hover:border-[#0369A1]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="total-days"
                            className="mb-1 block text-[11px] font-bold text-slate-700"
                          >
                            Total Days *
                          </label>
                          <input
                            id="total-days"
                            type="number"
                            min={1}
                            max={730}
                            value={totalDays}
                            onChange={(e) => setTotalDays(e.target.value)}
                            required
                            placeholder="e.g. 30"
                            className="w-full rounded-lg border border-[#C9B9A6] bg-white px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-[#0369A1]"
                          />
                        </div>
                      </div>
                    )}

                    {/* Conditional Inputs for Crash Course (Hours) */}
                    {durationType === "crash" && (
                      <div className="mt-3 space-y-3">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="crash-start-date"
                              className="mb-1 block text-[11px] font-bold text-slate-700"
                            >
                              Start Date *
                            </label>
                            <div className="flex gap-1.5">
                              <input
                                id="crash-start-date"
                                type="text"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                required
                                maxLength={40}
                                placeholder="DD-MM-YY"
                                className="min-w-0 flex-1 rounded-lg border border-[#C9B9A6] bg-white px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-[#F26522]"
                              />
                              <input
                                type="date"
                                aria-label="Pick crash course start date"
                                onChange={(e) => {
                                  if (e.target.value) {
                                    setStartDate(
                                      formatDatePickerToDisplay(e.target.value)
                                    );
                                  }
                                }}
                                className="w-9 shrink-0 cursor-pointer rounded-lg border border-[#C9B9A6] bg-white px-1 text-xs outline-none hover:border-[#F26522]"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="crash-end-date"
                              className="mb-1 block text-[11px] font-bold text-slate-700"
                            >
                              End Date *
                            </label>
                            <div className="flex gap-1.5">
                              <input
                                id="crash-end-date"
                                type="text"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                required
                                maxLength={40}
                                placeholder="DD-MM-YY"
                                className="min-w-0 flex-1 rounded-lg border border-[#C9B9A6] bg-white px-2.5 py-2 text-xs text-slate-900 outline-none focus:border-[#F26522]"
                              />
                              <input
                                type="date"
                                aria-label="Pick crash course end date"
                                onChange={(e) => {
                                  if (e.target.value) {
                                    setEndDate(
                                      formatDatePickerToDisplay(e.target.value)
                                    );
                                  }
                                }}
                                className="w-9 shrink-0 cursor-pointer rounded-lg border border-[#C9B9A6] bg-white px-1 text-xs outline-none hover:border-[#F26522]"
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="total-hours"
                            className="mb-1 block text-[11px] font-bold text-slate-700"
                          >
                            Total Hours *
                          </label>
                          <input
                            id="total-hours"
                            type="number"
                            min={1}
                            max={1000}
                            value={totalHours}
                            onChange={(e) => setTotalHours(e.target.value)}
                            required
                            placeholder="e.g. 24"
                            className="w-full rounded-lg border border-[#C9B9A6] bg-white px-3 py-2 text-xs font-semibold text-slate-900 outline-none focus:border-[#F26522]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* 4. Date of Issue */}
                  <div>
                    <label
                      htmlFor="issue-date"
                      className="mb-1 block text-xs font-bold text-slate-700"
                    >
                      4. Date of Issue *
                    </label>
                    <div className="flex gap-2">
                      <input
                        id="issue-date"
                        type="text"
                        value={issueDate}
                        onChange={(e) => setIssueDate(e.target.value)}
                        required
                        maxLength={40}
                        placeholder="DD-MM-YY (e.g. 30-12-26)"
                        className="min-w-0 flex-1 rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100"
                      />
                      <input
                        type="date"
                        aria-label="Pick issue date from calendar"
                        onChange={(e) => {
                          if (e.target.value) {
                            setIssueDate(
                              formatDatePickerToDisplay(e.target.value)
                            );
                          }
                        }}
                        className="w-11 shrink-0 cursor-pointer rounded-xl border border-[#C9B9A6] bg-white px-2 text-xs text-slate-700 outline-none hover:border-[#0369A1]"
                      />
                      <button
                        type="button"
                        onClick={() => setIssueDate(getTodayFormatted())}
                        className="shrink-0 rounded-xl border border-[#D4C6B6] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#F26522] hover:text-[#F26522]"
                      >
                        Today
                      </button>
                    </div>
                  </div>

                  {/* Collapsible Optional Defaults */}
                  <div className="rounded-xl border border-[#E5DBD0] bg-[#FAF8F5] px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={() => setShowOptional((prev) => !prev)}
                      className="flex w-full items-center justify-between text-xs font-semibold text-slate-600 hover:text-[#0B1730]"
                    >
                      <span>
                        Auto-Generated Defaults ({grade} • {division})
                      </span>
                      {showOptional ? (
                        <FaChevronUp className="text-[10px]" />
                      ) : (
                        <FaChevronDown className="text-[10px]" />
                      )}
                    </button>

                    {showOptional && (
                      <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#E5DBD0] pt-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="opt-grade"
                            className="mb-1 block text-[11px] font-bold text-slate-600"
                          >
                            Grade
                          </label>
                          <input
                            id="opt-grade"
                            type="text"
                            value={grade}
                            onChange={(e) => setGrade(e.target.value)}
                            maxLength={40}
                            className="w-full rounded-lg border border-[#C9B9A6] bg-white px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-[#0369A1]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="opt-division"
                            className="mb-1 block text-[11px] font-bold text-slate-600"
                          >
                            Division
                          </label>
                          <input
                            id="opt-division"
                            type="text"
                            value={division}
                            onChange={(e) => setDivision(e.target.value)}
                            maxLength={60}
                            className="w-full rounded-lg border border-[#C9B9A6] bg-white px-3 py-1.5 text-xs text-slate-900 outline-none focus:border-[#0369A1]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800"
                    >
                      <FaExclamationCircle className="mt-0.5 shrink-0 text-[#C81E2B]" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5 disabled:opacity-60 ${
                      editingId
                        ? "bg-gradient-to-r from-[#0369A1] to-[#0284C7]"
                        : "bg-gradient-to-r from-[#F26522] to-[#EA580C]"
                    }`}
                  >
                    {editingId ? (
                      <FaCheckCircle className="text-sm" />
                    ) : (
                      <FaPlusCircle className="text-sm" />
                    )}
                    <span>
                      {submitting
                        ? "Saving to Backend..."
                        : editingId
                        ? "Update Certificate"
                        : "Generate & Save Certificate"}
                    </span>
                  </button>
                </form>
              </div>

              {/* RIGHT: Live Certificate Preview */}
              <div className="space-y-4 lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white p-3 shadow-[0_18px_45px_rgba(74,50,34,0.09)] sm:p-4">
                  <div className="mb-2.5 flex items-center justify-between px-1">
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0369A1]">
                      Live Certificate Preview
                    </span>
                    <span className="rounded-full bg-[#FAF3EB] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#7C3F19]">
                      ID: {editingId || "Auto-Assigned on Save"}
                    </span>
                  </div>

                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="Live Webhead Certificate Preview"
                      className="w-full rounded-xl border border-slate-200 object-contain"
                    />
                  ) : (
                    <div className="flex aspect-[2000/1414] items-center justify-center rounded-xl bg-[#FAF8F5] text-xs font-semibold text-slate-400">
                      Rendering certificate preview...
                    </div>
                  )}
                </div>

                {/* Immediate Post-Save Action Banner */}
                {latestSaved && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-2.5">
                        <FaCheckCircle className="mt-0.5 shrink-0 text-lg text-emerald-600" />
                        <div>
                          <p className="text-sm font-bold text-slate-900">
                            {latestSaved.wasUpdated
                              ? "Certificate Updated in Backend!"
                              : "Certificate Auto-Generated & Saved!"}
                          </p>
                          <p className="text-xs text-slate-600">
                            <strong>{latestSaved.candidateName}</strong> • ID:{" "}
                            <span className="font-mono font-bold text-[#0369A1]">
                              {latestSaved.certificateId}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDownloadCert(latestSaved)}
                          disabled={downloadingId === latestSaved.certificateId}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#F26522] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#EA580C]"
                        >
                          <FaDownload className="text-[11px]" />
                          <span>Download PNG</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopyLink(latestSaved.certificateId)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0369A1] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0B1730]"
                        >
                          <FaCopy className="text-[11px]" />
                          <span>
                            {copiedId === latestSaved.certificateId
                              ? "Copied!"
                              : "Copy Verify Link"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleStartEdit(latestSaved)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:border-[#F26522] hover:text-[#F26522]"
                        >
                          <FaEdit className="text-[11px]" />
                          <span>Edit</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* STORED CERTIFICATES DIRECTORY */}
            <div className="overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-[#E5DBD0] bg-[#FAF8F5] px-5 py-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-base font-bold text-[#0B1730]">
                    Stored Certificates ({certificates.length})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click <strong>Edit</strong> on any certificate to update its
                    name, course, duration, or dates anytime.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:w-64">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, course, or ID..."
                      className="w-full rounded-xl border border-[#C9B9A6] bg-white py-2 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-[#0369A1]"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => fetchCertificateDirectory(adminSecret)}
                    disabled={loadingList}
                    title="Refresh list from backend"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C9B9A6] bg-white text-xs text-slate-600 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                  >
                    <FaSyncAlt className={loadingList ? "animate-spin" : ""} />
                  </button>
                </div>
              </div>

              {filteredCertificates.length === 0 ? (
                <p className="px-6 py-10 text-center text-sm text-slate-500">
                  No matching certificates found.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredCertificates.map((cert) => {
                    const isCurrentlyEditing = editingId === cert.certificateId;
                    const durationSummary = formatDurationSummary(cert);
                    return (
                      <div
                        key={cert.certificateId}
                        className={`flex flex-col justify-between gap-3 px-5 py-4 transition sm:flex-row sm:items-center ${
                          isCurrentlyEditing
                            ? "bg-amber-50/70"
                            : "hover:bg-[#FAF8F5]/70"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-bold text-slate-900">
                              {cert.candidateName}
                            </p>
                            <span className="rounded-md bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-bold text-[#0369A1]">
                              {cert.certificateId}
                            </span>
                            {isCurrentlyEditing && (
                              <span className="rounded-md bg-amber-200 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-900">
                                Editing
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs text-slate-600">
                            {cert.courseTitle} • {cert.grade} • Issued{" "}
                            {cert.issueDate}
                          </p>
                          {durationSummary && (
                            <p className="mt-0.5 truncate text-[11px] font-semibold text-[#7C3F19]">
                              {durationSummary}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(cert)}
                            className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-500 hover:text-white"
                          >
                            <FaEdit className="text-[11px]" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDownloadCert(cert)}
                            disabled={downloadingId === cert.certificateId}
                            className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#EA580C] transition hover:bg-[#F26522] hover:text-white"
                          >
                            <FaDownload className="text-[10px]" />
                            <span>
                              {downloadingId === cert.certificateId
                                ? "..."
                                : "PNG"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyLink(cert.certificateId)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                          >
                            <FaCopy className="text-[10px]" />
                            <span>
                              {copiedId === cert.certificateId
                                ? "Copied!"
                                : "Link"}
                            </span>
                          </button>

                          <Link
                            to={`/verify?id=${encodeURIComponent(
                              cert.certificateId
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#0369A1] transition hover:bg-[#0369A1] hover:text-white"
                          >
                            <span>Verify</span>
                            <FaExternalLinkAlt className="text-[9px]" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default IssueCertificate;