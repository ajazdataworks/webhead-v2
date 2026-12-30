import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaAward,
  FaCheckCircle,
  FaDownload,
  FaExclamationCircle,
  FaLink,
  FaPrint,
  FaSearch,
  FaShieldAlt,
} from "react-icons/fa";
import Container from "../components/common/Container";
import logo from "../assets/images/webhead-logo.png";

function drawCertificateCanvas(cert, logoImg) {
  const width = 2000;
  const height = 1414;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#FFFDF9");
  bgGrad.addColorStop(0.5, "#FAF6EE");
  bgGrad.addColorStop(1, "#F5EFE4");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "#1E3A5F";
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  ctx.strokeStyle = "#F26522";
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 68, width - 136, height - 136);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(84, 84, width - 168, height - 168);

  if (logoImg) {
    ctx.drawImage(logoImg, width / 2 - 335, 138, 128, 128);
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#0B1730";
  ctx.font = "800 54px Georgia, 'Times New Roman', serif";
  ctx.fillText("WEBHEAD", width / 2 - 182, 195);

  ctx.font = "700 34px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#1E3A5F";
  ctx.fillText("TECHNOLOGIES", width / 2 - 182, 236);

  ctx.font = "600 20px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#F26522";
  ctx.fillText(
    (cert.division || "ENTERPRISE DIVISION").toUpperCase(),
    width / 2 - 180,
    268
  );

  ctx.textAlign = "center";
  ctx.fillStyle = "#111827";
  ctx.font = "700 50px Georgia, 'Times New Roman', serif";
  ctx.fillText("ENTERPRISE CERTIFICATE OF COMPLETION", width / 2, 392);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 320, 424);
  ctx.lineTo(width / 2 + 320, 424);
  ctx.stroke();

  ctx.fillStyle = "#4B5563";
  ctx.font = "italic 32px Georgia, 'Times New Roman', serif";
  ctx.fillText("This is to certify that", width / 2, 495);

  ctx.fillStyle = "#0B1730";
  ctx.font = "700 62px Georgia, 'Times New Roman', serif";
  ctx.fillText(cert.candidateName, width / 2, 595);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 420, 624);
  ctx.lineTo(width / 2 + 420, 624);
  ctx.stroke();

  ctx.fillStyle = "#374151";
  ctx.font = "400 32px Arial, Helvetica, sans-serif";
  ctx.fillText("is certified by WebHead Technologies as", width / 2, 700);

  ctx.fillStyle = "#0B1730";
  ctx.font = "700 46px Arial, Helvetica, sans-serif";
  ctx.fillText(cert.courseTitle, width / 2, 778);

  ctx.strokeStyle = "#F26522";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 350, 802);
  ctx.lineTo(width / 2 + 350, 802);
  ctx.stroke();

  ctx.fillStyle = "#1F2937";
  ctx.font = "600 34px Arial, Helvetica, sans-serif";
  ctx.fillText(`with ${cert.grade}`, width / 2, 868);

  ctx.textAlign = "left";
  ctx.fillStyle = "#374151";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Certificate ID:", 580, 1020);
  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(cert.certificateId, 765, 1020);

  ctx.fillStyle = "#374151";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Date:", 1085, 1020);
  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(cert.issueDate, 1165, 1020);

  ctx.textAlign = "center";
  ctx.strokeStyle = "#374151";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(1410, 1134);
  ctx.lineTo(1780, 1134);
  ctx.stroke();

  ctx.fillStyle = "#1F2937";
  ctx.font = "600 25px Arial, Helvetica, sans-serif";
  ctx.fillText("WebHead Technologies", 1595, 1172);

  ctx.fillStyle = "#1F2937";
  ctx.font = "500 24px Arial, Helvetica, sans-serif";
  ctx.fillText(
    "The Certificate ID can be verified at webhead.co.in/verify to check the authenticity of this certificate",
    width / 2,
    1306
  );

  return canvas;
}

function getDownloadExtension(imageSrc) {
  if (imageSrc.startsWith("data:image/png") || /\.png(\?|$)/i.test(imageSrc)) {
    return "png";
  }
  if (imageSrc.startsWith("data:image/webp") || /\.webp(\?|$)/i.test(imageSrc)) {
    return "webp";
  }
  return "jpg";
}

const Verify = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = (searchParams.get("id") || "").trim().toUpperCase();

  const [certInput, setCertInput] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Certificate Verification | Webhead Technologies";

    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  const verifyCertificateId = async (rawId) => {
    const cleanId = String(rawId || "")
      .trim()
      .toUpperCase();

    if (!cleanId) {
      setError("Please enter a Certification ID.");
      setCertificate(null);
      return;
    }

    setLoading(true);
    setError("");
    setCertificate(null);

    try {
      const res = await fetch(
        `/api/verify?id=${encodeURIComponent(cleanId)}`
      );
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.valid || !data?.certificate) {
        setError(
          data?.message ||
            "No matching certificate found. Please check the Certification ID and try again."
        );
        return;
      }

      setCertificate(data.certificate);
      setSearchParams({ id: data.certificate.certificateId }, { replace: true });
    } catch {
      setError("Unable to reach the verification server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) {
      verifyCertificateId(initialId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    verifyCertificateId(certInput);
  };

  const handleDownloadCertificate = () => {
    if (!certificate || downloading) return;
    setDownloading(true);

    // Download the exact uploaded certificate image if present
    if (certificate.certificateImage) {
      const ext = getDownloadExtension(certificate.certificateImage);
      const link = document.createElement("a");
      link.download = `Webhead-Certificate-${certificate.certificateId}.${ext}`;
      link.href = certificate.certificateImage;
      link.click();
      setDownloading(false);
      return;
    }

    // Fallback to dynamic canvas render if no custom image was uploaded
    const img = new Image();
    img.src = logo;
    img.onload = () => {
      const canvas = drawCertificateCanvas(certificate, img);
      const link = document.createElement("a");
      link.download = `Webhead-Certificate-${certificate.certificateId}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      setDownloading(false);
    };
    img.onerror = () => {
      const canvas = drawCertificateCanvas(certificate, null);
      const link = document.createElement("a");
      link.download = `Webhead-Certificate-${certificate.certificateId}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      setDownloading(false);
    };
  };

  const handleCopyShareLink = async () => {
    if (!certificate) return;
    const shareUrl = `${window.location.origin}/verify?id=${encodeURIComponent(
      certificate.certificateId
    )}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFE9E1] via-[#F7F3ED] to-[#EAE1D6] pt-[118px] pb-16 sm:pt-[124px]">
      {/* Executive Dark-Navy Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#0B1730] via-[#0F274A] to-[#0369A1] py-10 text-center text-white shadow-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#0369A1] via-[#F26522] to-[#C81E2B]"
        />
        <Container>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-200">
            <FaShieldAlt className="text-[#F26522]" />
            Official Credential Portal
          </div>
          <h1 className="font-display mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-[28px]">
            All certificates distributed by Webhead Technologies have a unique
            Certification ID.
          </h1>
        </Container>
      </div>

      <Container className="mt-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mx-auto max-w-3xl rounded-2xl border border-[#C9B9A6] bg-white px-6 py-8 text-center shadow-[0_18px_45px_rgba(74,50,34,0.09)] sm:px-10 sm:py-10"
        >
          <div className="mx-auto flex items-center justify-center gap-3">
            <img
              src={logo}
              alt="Webhead Technologies"
              className="h-12 w-auto object-contain"
            />
            <div className="text-left leading-tight">
              <span className="font-display block text-base font-extrabold text-[#0B1730]">
                Webhead
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#F26522]">
                Technologies
              </span>
            </div>
          </div>

          <p className="mt-5 text-sm font-medium text-slate-700 sm:text-base">
            To verify the authenticity of a certificate issued by Webhead
            Technologies, please enter the Certification ID
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row"
          >
            <input
              type="text"
              value={certInput}
              onChange={(e) => setCertInput(e.target.value.toUpperCase())}
              placeholder="Enter Certification ID (e.g. BKPS38FY2)"
              aria-label="Certification ID"
              maxLength={32}
              className="flex-1 rounded-xl border border-[#C9B9A6] bg-[#FAF8F5] px-4 py-3 text-center font-mono text-sm font-bold uppercase tracking-wider text-[#0B1730] outline-none transition focus:border-[#0369A1] focus:bg-white focus:ring-2 focus:ring-sky-100 sm:text-left"
            />

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-7 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(242,101,34,0.32)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(242,101,34,0.42)] disabled:opacity-60"
            >
              <FaSearch className="text-xs" />
              <span>{loading ? "Verifying..." : "Submit"}</span>
            </button>
          </form>

          <p className="mt-6 text-xs text-slate-500">
            Kindly contact us at{" "}
            <a
              href="mailto:enquiry@webhead.co.in"
              className="font-semibold text-[#0369A1] underline decoration-sky-300 underline-offset-2 hover:text-[#F26522]"
            >
              enquiry@webhead.co.in
            </a>{" "}
            regarding fraudulent certificates.
          </p>

          {error && (
            <div
              role="alert"
              className="mx-auto mt-6 flex max-w-xl items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-left text-xs font-semibold text-red-800 sm:text-sm"
            >
              <FaExclamationCircle className="shrink-0 text-base text-[#C81E2B]" />
              <span>{error}</span>
            </div>
          )}
        </motion.div>

        {/* Verified Certificate Result */}
        {certificate && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mx-auto mt-8 max-w-5xl space-y-6"
          >
            {/* Status & Download Bar */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg text-emerald-700">
                  <FaCheckCircle />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base font-bold text-slate-900">
                      Authentic Certificate Verified
                    </h2>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      ID: {certificate.certificateId}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 sm:text-[13px]">
                    Issued to{" "}
                    <strong className="text-slate-900">
                      {certificate.candidateName}
                    </strong>{" "}
                    for{" "}
                    <strong className="text-slate-900">
                      {certificate.courseTitle}
                    </strong>{" "}
                    ({certificate.grade}) on {certificate.issueDate}.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  disabled={downloading}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-95"
                >
                  <FaDownload />
                  <span>{downloading ? "Preparing..." : "Download"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#0369A1] hover:text-[#0369A1]"
                >
                  <FaPrint />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-[#FAF8F5] px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-[#F26522] hover:text-[#F26522]"
                >
                  <FaLink />
                  <span>{copied ? "Link Copied!" : "Copy Verify Link"}</span>
                </button>
              </div>
            </div>

            {/* Uploaded Official Certificate Image (Primary View) */}
            {certificate.certificateImage ? (
              <div className="overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white p-3 shadow-[0_24px_60px_rgba(11,23,48,0.16)] sm:p-4">
                <img
                  src={certificate.certificateImage}
                  alt={`Official Webhead Technologies Certificate for ${certificate.candidateName}`}
                  className="mx-auto block h-auto w-full rounded-xl object-contain"
                />
              </div>
            ) : (
              /* Fallback Branded Webhead Certificate Template */
              <div className="overflow-hidden rounded-2xl border-4 border-[#1E3A5F] bg-gradient-to-br from-[#FFFDF9] via-[#FAF6EE] to-[#F5EFE4] p-3 shadow-[0_24px_60px_rgba(11,23,48,0.16)] sm:p-5">
                <div className="relative rounded-xl border-2 border-[#F26522] p-2">
                  <div className="rounded-lg border border-[#C5A059] px-5 py-8 text-center sm:px-12 sm:py-12">
                    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                      <img
                        src={logo}
                        alt="Webhead Technologies"
                        className="h-16 w-auto object-contain sm:h-20"
                      />
                      <div className="text-center sm:text-left">
                        <p className="font-serif text-2xl font-extrabold tracking-tight text-[#0B1730] sm:text-3xl">
                          WEBHEAD
                        </p>
                        <p className="text-sm font-bold tracking-[0.14em] text-[#1E3A5F] sm:text-base">
                          TECHNOLOGIES
                        </p>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F26522]">
                          {certificate.division || "Enterprise Division"}
                        </p>
                      </div>
                    </div>

                    <h3 className="mt-7 font-serif text-xl font-bold tracking-wide text-slate-900 sm:text-3xl">
                      ENTERPRISE CERTIFICATE OF COMPLETION
                    </h3>

                    <div className="mx-auto mt-3 h-[2px] w-48 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />

                    <p className="mt-6 font-serif text-base italic text-slate-600 sm:text-lg">
                      This is to certify that
                    </p>

                    <p className="mt-3 font-serif text-2xl font-bold text-[#0B1730] sm:text-4xl">
                      {certificate.candidateName}
                    </p>

                    <div className="mx-auto mt-3 h-[1.5px] max-w-md bg-[#C5A059]/80" />

                    <p className="mt-6 text-sm text-slate-700 sm:text-base">
                      is certified by WebHead Technologies as
                    </p>

                    <p className="mt-2 font-display text-xl font-extrabold text-[#0B1730] sm:text-3xl">
                      {certificate.courseTitle}
                    </p>

                    <div className="mx-auto mt-2 h-[3px] w-56 rounded-full bg-[#F26522]" />

                    <p className="mt-4 text-base font-semibold text-slate-800 sm:text-lg">
                      with {certificate.grade}
                    </p>

                    <div className="mt-10 grid grid-cols-1 items-center gap-6 border-t border-[#C5A059]/40 pt-7 sm:grid-cols-3">
                      <div className="flex justify-center sm:justify-start">
                        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 border-[#F7E29C] bg-gradient-to-br from-[#F4D06F] via-[#D4AF37] to-[#9E7B22] text-center shadow-md">
                          <FaAward className="text-xl text-[#4A3208]" />
                          <span className="mt-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#4A3208]">
                            WebHead
                          </span>
                          <span className="text-[8px] font-bold uppercase text-[#4A3208]">
                            Verified
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1 text-center text-xs text-slate-700 sm:text-sm">
                        <p>
                          Certificate ID:{" "}
                          <strong className="font-mono text-[#0B1730]">
                            {certificate.certificateId}
                          </strong>
                        </p>
                        <p>
                          Date:{" "}
                          <strong className="text-[#0B1730]">
                            {certificate.issueDate}
                          </strong>
                        </p>
                      </div>

                      <div className="text-center sm:text-right">
                        <div className="mx-auto mt-6 h-[1.5px] w-44 bg-slate-500 sm:ml-auto sm:mr-0" />
                        <p className="mt-1.5 text-xs font-semibold text-slate-700">
                          WebHead Technologies
                        </p>
                      </div>
                    </div>

                    <p className="mt-7 text-xs text-slate-600 sm:text-sm">
                      The Certificate ID can be verified at{" "}
                      <strong className="text-[#0369A1]">
                        webhead.co.in/verify
                      </strong>{" "}
                      to check the authenticity of this certificate
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </Container>
    </div>
  );
};

export default Verify;