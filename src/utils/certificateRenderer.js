const TEMPLATE_URL = "/images/certificate-template.png";

// Certificates permanently locked to their original issued artwork
const FROZEN_CERTIFICATES = {
  BKPS38FY2: "/images/certificates/BKPS38FY2.png",
};

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function ensureFontsReady() {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await Promise.all([
        document.fonts.load('400 72px "Great Vibes"'),
        document.fonts.ready,
      ]);
    } catch {
      // Fall back gracefully if offline
    }
  }
}

function fitTextFont(ctx, text, baseSize, minSize, maxWidth, fontTemplate) {
  let size = baseSize;
  ctx.font = fontTemplate(size);
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = fontTemplate(size);
  }
  return size;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function cleanDurationValue(raw, unitPattern) {
  return String(raw || "")
    .trim()
    .replace(unitPattern, "")
    .trim();
}

function formatCandidateNameForScript(rawName) {
  const cleaned = String(rawName || "Candidate Name")
    .trim()
    .replace(/\s+/g, " ");

  // Script calligraphy fonts tangle in ALL CAPS; auto-convert ALL CAPS to Title Case
  const isAllCaps = cleaned === cleaned.toUpperCase() && /[A-Z]/.test(cleaned);
  if (!isAllCaps) return cleaned;

  return cleaned
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase());
}

export function formatDurationSummary(cert) {
  if (!cert) return "";

  const type = String(cert.durationType || "").toLowerCase();
  const startDate = String(cert.startDate || "").trim();
  const endDate = String(cert.endDate || "").trim();
  const rawDays = cleanDurationValue(cert.totalDays, /\s*days?$/i);
  const rawHours = cleanDurationValue(cert.totalHours, /\s*(?:hours?|hrs?)$/i);

  if (type === "monthly") {
    const parts = [];
    if (rawDays) {
      parts.push(
        `Course Duration: ${rawDays} ${rawDays === "1" ? "Day" : "Days"}`
      );
    }
    if (startDate) {
      parts.push(`Start Date: ${startDate}`);
    }
    return parts.join("   |   ");
  }

  if (type === "crash") {
    const parts = [];
    if (startDate) {
      parts.push(`Start Date: ${startDate}`);
    }
    if (endDate) {
      parts.push(`End Date: ${endDate}`);
    }
    if (rawHours) {
      parts.push(`Total Hours: ${rawHours}`);
    }
    return parts.join("   |   ");
  }

  return "";
}

function drawSmallFlourishDivider(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = "#C5A059";
  ctx.fillStyle = "#C5A059";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 210, cy);
  ctx.lineTo(cx - 46, cy);
  ctx.moveTo(cx + 46, cy);
  ctx.lineTo(cx + 210, cy);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 42, cy);
  ctx.quadraticCurveTo(cx - 18, cy - 11, cx, cy);
  ctx.quadraticCurveTo(cx + 18, cy + 11, cx + 42, cy);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStyledCourseTitle(ctx, courseTitle, centerX, y, maxWidth) {
  fitTextFont(
    ctx,
    courseTitle,
    46,
    28,
    maxWidth,
    (size) => `700 ${size}px Arial, Helvetica, sans-serif`
  );

  // Accent specialization after "using " in warm bronze-orange (e.g. Power BI)
  const splitMatch = courseTitle.match(/^(.+?\busing\s+)(.+)$/i);
  if (splitMatch) {
    const mainPart = splitMatch[1];
    const accentPart = splitMatch[2];
    const wMain = ctx.measureText(mainPart).width;
    const wAccent = ctx.measureText(accentPart).width;
    const startX = centerX - (wMain + wAccent) / 2;

    ctx.textAlign = "left";
    ctx.fillStyle = "#0B1730";
    ctx.fillText(mainPart, startX, y);

    ctx.fillStyle = "#C97A32";
    ctx.fillText(accentPart, startX + wMain, y);
  } else {
    ctx.textAlign = "center";
    ctx.fillStyle = "#0B1730";
    ctx.fillText(courseTitle, centerX, y);
  }
}

export async function renderCertificateDataUrl(cert) {
  const certIdKey = String(cert?.certificateId || "")
    .trim()
    .toUpperCase();
  const frozenUrl = FROZEN_CERTIFICATES[certIdKey];

  if (frozenUrl) {
    const frozenImg = await loadImage(frozenUrl);
    if (frozenImg) {
      const canvas = document.createElement("canvas");
      canvas.width = frozenImg.naturalWidth || frozenImg.width;
      canvas.height = frozenImg.naturalHeight || frozenImg.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(frozenImg, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/png");
    }
  }

  const [templateImg] = await Promise.all([
    loadImage(TEMPLATE_URL),
    ensureFontsReady(),
  ]);

  const width = 2000;
  const height = templateImg
    ? Math.round((templateImg.height / templateImg.width) * width)
    : 1414;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  // 1. Draw the exact approved master template artwork
  if (templateImg) {
    ctx.drawImage(templateImg, 0, 0, width, height);
  } else {
    ctx.fillStyle = "#FAF5E8";
    ctx.fillRect(0, 0, width, height);
  }

  const centerX = width / 2;

  // 2. Candidate Name (refined small-sized script, auto Title Case for ALL CAPS)
  const candidateName = formatCandidateNameForScript(cert?.candidateName);
  ctx.textAlign = "center";
  ctx.fillStyle = "#0B1730";
  fitTextFont(
    ctx,
    candidateName,
    82,
    48,
    width * 0.68,
    (size) => `400 ${size}px "Great Vibes", "Brush Script MT", Georgia, cursive`
  );
  ctx.fillText(candidateName, centerX, Math.round(height * 0.542));

  // 3. Small gold ornamental divider beneath candidate name
  drawSmallFlourishDivider(ctx, centerX, Math.round(height * 0.576));

  // 4. Connector Line
  ctx.textAlign = "center";
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 32px Arial, Helvetica, sans-serif";
  ctx.fillText(
    "is certified by WebHead Technologies as",
    centerX,
    Math.round(height * 0.625)
  );

  // 5. Course / Program Title
  const courseTitle = cert?.courseTitle || "Certification Program";
  drawStyledCourseTitle(
    ctx,
    courseTitle,
    centerX,
    Math.round(height * 0.674),
    width * 0.68
  );

  // 6. Grade Line
  ctx.textAlign = "center";
  ctx.fillStyle = "#1F2937";
  ctx.font = "500 34px Arial, Helvetica, sans-serif";
  ctx.fillText(
    `with ${cert?.grade || "Grade A"}`,
    centerX,
    Math.round(height * 0.718)
  );

  // 7. Course Duration / Crash Course Pill
  const durationLine = formatDurationSummary(cert);
  if (durationLine) {
    fitTextFont(
      ctx,
      durationLine,
      25,
      18,
      width * 0.62,
      (size) => `600 ${size}px Arial, Helvetica, sans-serif`
    );
    const textWidth = ctx.measureText(durationLine).width;
    const pillW = Math.min(width * 0.66, textWidth + 76);
    const pillH = 52;
    const pillX = centerX - pillW / 2;
    const pillY = Math.round(height * 0.742);

    ctx.save();
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 26);
    ctx.fillStyle = "rgba(250, 245, 232, 0.88)";
    ctx.fill();
    ctx.strokeStyle = "#C5A059";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = "#1E3A5F";
    ctx.textAlign = "center";
    ctx.fillText(durationLine, centerX, pillY + 35);
    ctx.restore();
  }

  // 8. Certificate ID & Date Row (centered cleanly between gold seal and signature)
  const certIdText = cert?.certificateId || "AUTO-GENERATED";
  const dateText = cert?.issueDate || "--";
  const metaY = Math.round(height * 0.822);

  const idStartX = Math.round(width * 0.285);
  const idEndX = Math.round(width * 0.485);
  const dateStartX = Math.round(width * 0.525);
  const dateEndX = Math.round(width * 0.665);

  ctx.textAlign = "left";
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Certificate ID:", idStartX, metaY);

  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(certIdText, idStartX + 178, metaY);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(idStartX, metaY + 14);
  ctx.lineTo(idEndX, metaY + 14);
  ctx.stroke();

  ctx.fillStyle = "#1F2937";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Date:", dateStartX, metaY);

  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(dateText, dateStartX + 78, metaY);

  ctx.beginPath();
  ctx.moveTo(dateStartX, metaY + 14);
  ctx.lineTo(dateEndX, metaY + 14);
  ctx.stroke();

  return canvas.toDataURL("image/png");
}