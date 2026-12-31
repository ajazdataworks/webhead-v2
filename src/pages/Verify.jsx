import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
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
import {
  formatDurationSummary,
  renderCertificateDataUrl,
} from "../utils/certificateRenderer";

const Verify = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = (searchParams.get("id") || "").trim().toUpperCase();

  const [certInput, setCertInput] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [renderedImage, setRenderedImage] = useState("");
  const [copied, setCopied] = useState(false);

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

  useEffect(() => {
    let cancelled = false;
    if (!certificate) {
      setRenderedImage("");
      return undefined;
    }

    renderCertificateDataUrl(certificate).then((url) => {
      if (!cancelled) {
        setRenderedImage(url);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [certificate]);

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

  const handleDownloadCertificate = async () => {
    if (!certificate) return;
    const dataUrl =
      renderedImage || (await renderCertificateDataUrl(certificate));
    if (!dataUrl || !dataUrl.startsWith("data:image/")) return;

    const response = await fetch(dataUrl);
    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `Webhead-Certificate-${certificate.certificateId}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  };

  const handlePrintCertificate = async () => {
    if (!certificate) return;
    const imgUrl =
      renderedImage || (await renderCertificateDataUrl(certificate));
    if (!imgUrl || !imgUrl.startsWith("data:image/")) return;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc) {
      iframe.remove();
      return;
    }

    doc.open();
    doc.write(`<!DOCTYPE html>
<html>
  <head>
    <title>Webhead-Certificate-${certificate.certificateId}</title>
    <style>
      @page { size: landscape; margin: 0; }
      html, body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #ffffff;
      }
      img {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
        display: block;
      }
    </style>
  </head>
  <body>
    <img src="${imgUrl}" alt="Certificate ${certificate.certificateId}" />
  </body>
</html>`);
    doc.close();

    const triggerPrint = () => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        iframe.remove();
      }, 1000);
    };

    const imgEl = doc.querySelector("img");
    if (imgEl && !imgEl.complete) {
      imgEl.onload = triggerPrint;
    } else {
      setTimeout(triggerPrint, 150);
    }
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

  const durationSummary = certificate ? formatDurationSummary(certificate) : "";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#EFE9E1] via-[#F7F3ED] to-[#EAE1D6] pt-[130px] pb-16 sm:pt-[138px]">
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

        {certificate && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mx-auto mt-8 max-w-5xl space-y-6"
          >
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
                  {durationSummary && (
                    <p className="mt-1 text-xs font-semibold text-[#7C3F19]">
                      {durationSummary}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  disabled={!renderedImage}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F26522] to-[#EA580C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-95 disabled:opacity-60"
                >
                  <FaDownload />
                  <span>Download</span>
                </button>

              <button
                  type="button"
                  onClick={handlePrintCertificate}
                  disabled={!renderedImage}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 transition hover:border-[#0369A1] hover:text-[#0369A1] disabled:opacity-60"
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

            <div className="overflow-hidden rounded-2xl border border-[#C9B9A6] bg-white p-3 shadow-[0_24px_60px_rgba(11,23,48,0.16)] sm:p-4">
              {renderedImage ? (
                <img
                  src={renderedImage}
                  alt={`Official Webhead Technologies Certificate for ${certificate.candidateName}`}
                  className="mx-auto block h-auto w-full rounded-xl object-contain"
                />
              ) : (
                <div className="flex aspect-[2000/1414] items-center justify-center rounded-xl bg-[#FAF8F5] text-sm font-semibold text-slate-400">
                  Loading official certificate...
                </div>
              )}
            </div>
          </motion.div>
        )}
      </Container>
    </div>
  );
};

export default Verify;