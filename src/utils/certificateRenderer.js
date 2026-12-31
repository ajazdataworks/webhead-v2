import logo from "../assets/images/webhead-logo.png";

const SIGNATURE_URL = "/images/webhead-signature.jpeg";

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
        document.fonts.load('400 62px "Great Vibes"'),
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

function createTransparentSignature(sigImg) {
  const srcW = sigImg.width;
  // Crop top 74% to exclude the "Chief Executive Officer (CEO)" text
  const srcH = Math.round(sigImg.height * 0.74);

  const offscreen = document.createElement("canvas");
  offscreen.width = srcW;
  offscreen.height = srcH;
  const octx = offscreen.getContext("2d");
  octx.drawImage(sigImg, 0, 0, srcW, srcH, 0, 0, srcW, srcH);

  const imgData = octx.getImageData(0, 0, srcW, srcH);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const maxChannel = Math.max(r, g, b);
    const minChannel = Math.min(r, g, b);
    const saturation = maxChannel - minChannel;
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;

    if (luminance > 215 && saturation < 28) {
      data[i + 3] = 0;
    } else if (luminance > 185 && saturation < 28) {
      const fade = (215 - luminance) / 30;
      data[i + 3] = Math.round(data[i + 3] * fade);
    }
  }

  octx.putImageData(imgData, 0, 0);
  return offscreen;
}

function drawDualWatermarks(ctx, width, height, logoImg) {
  // Strictly clip both watermarks inside the inner gold border frame
  const innerX = 94;
  const innerY = 94;
  const innerW = width - 188;
  const innerH = height - 188;

  ctx.save();
  ctx.beginPath();
  ctx.rect(innerX, innerY, innerW, innerH);
  ctx.clip();

  // 1. Subtle diagonal repeating "WEBHEAD TECHNOLOGIES" security text watermark
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-Math.PI / 6);
  ctx.font = "700 22px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "rgba(181, 146, 78, 0.11)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const label = "WEBHEAD TECHNOLOGIES";
  const stepX = 390;
  const stepY = 128;

  for (let row = -12; row <= 12; row += 1) {
    const offsetX = row % 2 === 0 ? 0 : stepX / 2;
    for (let col = -6; col <= 6; col += 1) {
      ctx.fillText(label, col * stepX + offsetX, row * stepY);
    }
  }
  ctx.restore();

  // 2. Centered low-opacity WebHead Technologies crest logo watermark
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.065;
    const wmSize = 620;
    ctx.drawImage(
      logoImg,
      width / 2 - wmSize / 2,
      height / 2 - wmSize / 2 + 22,
      wmSize,
      wmSize
    );
    ctx.restore();
  }

  ctx.restore();
}

function drawCornerFlourish(ctx, x, y, sx, sy) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);
  ctx.strokeStyle = "#C5A059";
  ctx.fillStyle = "#C5A059";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Main corner L-scrolls
  ctx.beginPath();
  ctx.moveTo(0, 128);
  ctx.bezierCurveTo(2, 62, 18, 22, 54, 16);
  ctx.bezierCurveTo(24, 18, 16, 46, 36, 56);
  ctx.bezierCurveTo(50, 62, 62, 46, 48, 36);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.bezierCurveTo(62, 2, 22, 18, 16, 54);
  ctx.bezierCurveTo(18, 24, 46, 16, 56, 36);
  ctx.bezierCurveTo(62, 50, 46, 62, 36, 48);
  ctx.stroke();

  // Diagonal filigree leaf & diamond accent
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 20);
  ctx.quadraticCurveTo(68, 28, 92, 92);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(20, 20);
  ctx.quadraticCurveTo(28, 68, 92, 92);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(106, 18, 3.8, 0, Math.PI * 2);
  ctx.arc(18, 106, 3.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawGuillocheBorder(ctx, width, height) {
  ctx.save();
  ctx.strokeStyle = "#2A4A73";
  ctx.lineWidth = 1.65;
  const pad = 26;
  const waveAmp = 11;
  const step = 18;

  for (let x = pad; x <= width - pad; x += step) {
    const t = ((x - pad) / step) % 2 === 0 ? 1 : -1;
    ctx.beginPath();
    ctx.ellipse(x, pad + waveAmp, step * 0.65, waveAmp, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(
      x,
      height - pad - waveAmp,
      step * 0.65,
      waveAmp,
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();

    if (t > 0) {
      ctx.beginPath();
      ctx.ellipse(
        x + step / 2,
        pad + waveAmp,
        step * 0.45,
        waveAmp * 0.72,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(
        x + step / 2,
        height - pad - waveAmp,
        step * 0.45,
        waveAmp * 0.72,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }
  }

  for (let y = pad + 18; y <= height - pad - 18; y += step) {
    ctx.beginPath();
    ctx.ellipse(pad + waveAmp, y, waveAmp, step * 0.65, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(
      width - pad - waveAmp,
      y,
      waveAmp,
      step * 0.65,
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  }
  ctx.restore();

  // Inner designer framing (Navy + Gold Double Frame)
  ctx.strokeStyle = "#1E3A5F";
  ctx.lineWidth = 5;
  ctx.strokeRect(54, 54, width - 108, height - 108);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 1.8;
  ctx.strokeRect(90, 90, width - 180, height - 180);

  // Ornate gold flourishes at all 4 inner corners
  drawCornerFlourish(ctx, 102, 102, 1, 1);
  drawCornerFlourish(ctx, width - 102, 102, -1, 1);
  drawCornerFlourish(ctx, 102, height - 102, 1, -1);
  drawCornerFlourish(ctx, width - 102, height - 102, -1, -1);
}

function drawTitleScrollworkBanner(ctx, width, centerY) {
  const halfSpan = 650;
  const topY = centerY - 54;
  const botY = centerY + 46;

  ctx.save();
  ctx.strokeStyle = "#C5A059";
  ctx.fillStyle = "#C5A059";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";

  // Top & bottom double gold rails
  ctx.beginPath();
  ctx.moveTo(width / 2 - halfSpan, topY);
  ctx.lineTo(width / 2 + halfSpan, topY);
  ctx.moveTo(width / 2 - halfSpan, botY);
  ctx.lineTo(width / 2 + halfSpan, botY);
  ctx.stroke();

  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - halfSpan + 16, topY + 7);
  ctx.lineTo(width / 2 + halfSpan - 16, topY + 7);
  ctx.moveTo(width / 2 - halfSpan + 16, botY - 7);
  ctx.lineTo(width / 2 + halfSpan - 16, botY - 7);
  ctx.stroke();

  // Left & Right symmetrical decorative scroll brackets
  [-1, 1].forEach((dir) => {
    const bx = width / 2 + dir * halfSpan;
    ctx.save();
    ctx.translate(bx, centerY - 4);
    ctx.scale(dir, 1);
    ctx.lineWidth = 2.6;

    // Upper & lower curved scroll arms
    ctx.beginPath();
    ctx.moveTo(0, -50);
    ctx.bezierCurveTo(46, -54, 72, -32, 68, -10);
    ctx.bezierCurveTo(64, 6, 42, 6, 42, -8);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, 50);
    ctx.bezierCurveTo(46, 54, 72, 32, 68, 10);
    ctx.bezierCurveTo(64, -6, 42, -6, 42, 8);
    ctx.stroke();

    // Outer finial tip
    ctx.beginPath();
    ctx.moveTo(68, 0);
    ctx.quadraticCurveTo(92, -14, 108, 0);
    ctx.quadraticCurveTo(92, 14, 68, 0);
    ctx.fill();

    ctx.restore();
  });

  // Top-center & bottom-center mini crest accents
  [topY - 6, botY + 6].forEach((ay, idx) => {
    const flip = idx === 0 ? -1 : 1;
    ctx.save();
    ctx.translate(width / 2, ay);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-42, 0);
    ctx.quadraticCurveTo(-18, flip * 14, 0, flip * 4);
    ctx.quadraticCurveTo(18, flip * 14, 42, 0);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, flip * 9, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  ctx.restore();
}

function drawSmallFlourishDivider(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = "#C5A059";
  ctx.fillStyle = "#C5A059";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 210, cy);
  ctx.lineTo(cx - 48, cy);
  ctx.moveTo(cx + 48, cy);
  ctx.lineTo(cx + 210, cy);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 44, cy);
  ctx.quadraticCurveTo(cx - 20, cy - 12, cx, cy);
  ctx.quadraticCurveTo(cx + 20, cy + 12, cx + 44, cy);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawEngravedArcText(ctx, text, cx, cy, radius, isBottom, fontSpec) {
  ctx.save();
  ctx.font = fontSpec;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const chars = text.split("");
  const trackingPx = isBottom ? 2.4 : 2.1;
  const charWidths = chars.map((ch) => ctx.measureText(ch).width + trackingPx);
  const totalArcWidth = charWidths.reduce((sum, w) => sum + w, 0);
  const totalAngle = totalArcWidth / radius;

  let cursorAngle = isBottom
    ? Math.PI / 2 + totalAngle / 2
    : -Math.PI / 2 - totalAngle / 2;

  chars.forEach((ch, idx) => {
    const halfStep = charWidths[idx] / 2 / radius;
    cursorAngle += isBottom ? -halfStep : halfStep;

    const x = cx + radius * Math.cos(cursorAngle);
    const y = cy + radius * Math.sin(cursorAngle);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(isBottom ? cursorAngle - Math.PI / 2 : cursorAngle + Math.PI / 2);

    ctx.fillStyle = "rgba(255, 248, 210, 0.85)";
    ctx.fillText(ch, 0, 1.2);

    ctx.fillStyle = "#5B3C09";
    ctx.fillText(ch, 0, 0);
    ctx.restore();

    cursorAngle += isBottom ? -halfStep : halfStep;
  });

  ctx.restore();
}

function drawEngravedWebheadEmblem(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawMonogramLayer = (offsetY, strokeColor, fillColor) => {
    ctx.save();
    ctx.translate(0, offsetY);

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(-25, -8);
    ctx.lineTo(-19, 13);
    ctx.quadraticCurveTo(-15, 22, -8, 13);
    ctx.lineTo(-1, -4);
    ctx.lineTo(6, 13);
    ctx.quadraticCurveTo(13, 22, 18, 12);
    ctx.lineTo(22, -2);
    ctx.stroke();

    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.arc(23.5, -12, 4.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(27.5, -21.5, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  drawMonogramLayer(
    1.5,
    "rgba(255, 248, 210, 0.85)",
    "rgba(255, 248, 210, 0.85)"
  );
  drawMonogramLayer(0, "#5B3C09", "#5B3C09");

  ctx.restore();
}

function drawGoldSeal(ctx, cx, cy) {
  ctx.save();

  // Left & Right ribbons
  ctx.fillStyle = "#B88924";
  ctx.beginPath();
  ctx.moveTo(cx - 44, cy + 76);
  ctx.lineTo(cx - 74, cy + 174);
  ctx.lineTo(cx - 28, cy + 148);
  ctx.lineTo(cx - 4, cy + 176);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#C99A2E";
  ctx.beginPath();
  ctx.moveTo(cx + 44, cy + 76);
  ctx.lineTo(cx + 74, cy + 174);
  ctx.lineTo(cx + 28, cy + 148);
  ctx.lineTo(cx + 4, cy + 176);
  ctx.closePath();
  ctx.fill();

  // Scalloped gold medal edge
  const outerR = 104;
  const innerR = 94;
  const spikes = 28;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const sealGrad = ctx.createRadialGradient(
    cx - 26,
    cy - 26,
    12,
    cx,
    cy,
    outerR
  );
  sealGrad.addColorStop(0, "#FCF3C8");
  sealGrad.addColorStop(0.55, "#DCB550");
  sealGrad.addColorStop(1, "#9B741B");
  ctx.fillStyle = sealGrad;
  ctx.fill();

  // Outer engraved double border ring
  ctx.strokeStyle = "#FFF7D6";
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(cx, cy, 85, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#7D5811";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(cx, cy, 82, 0, Math.PI * 2);
  ctx.stroke();

  // Engraved Circular Brand Text
  drawEngravedArcText(
    ctx,
    "WEBHEAD TECHNOLOGIES",
    cx,
    cy,
    67,
    false,
    "700 13px Arial, Helvetica, sans-serif"
  );
  drawEngravedArcText(
    ctx,
    "OFFICIAL CERTIFIED",
    cx,
    cy,
    67,
    true,
    "700 11.5px Arial, Helvetica, sans-serif"
  );

  // Left & Right separator dots
  [Math.PI, 0].forEach((dotAngle) => {
    const dx = cx + 67 * Math.cos(dotAngle);
    const dy = cy + 67 * Math.sin(dotAngle);
    ctx.fillStyle = "rgba(255, 248, 210, 0.85)";
    ctx.beginPath();
    ctx.arc(dx, dy + 1, 2.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#5B3C09";
    ctx.beginPath();
    ctx.arc(dx, dy, 2.6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Inner medallion recessed ring
  ctx.strokeStyle = "#7D5811";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 248, 210, 0.8)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 45.5, 0, Math.PI * 2);
  ctx.stroke();

  // Center Engraved Webhead "wi" Monogram
  drawEngravedWebheadEmblem(ctx, cx, cy);

  ctx.restore();
}

function drawStyledCourseTitle(ctx, courseTitle, centerX, y) {
  fitTextFont(
    ctx,
    courseTitle,
    46,
    28,
    1360,
    (size) => `700 ${size}px Arial, Helvetica, sans-serif`
  );

  // Accent the specialization after "using " in warm bronze-orange (e.g. Power BI)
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
  const width = 2000;
  const height = 1414;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const [logoImg, sigImg] = await Promise.all([
    loadImage(logo),
    loadImage(SIGNATURE_URL),
    ensureFontsReady(),
  ]);

  // 1. Warm Ivory Parchment Base + Soft Luminous Center Glow
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#FCF8EE");
  bgGrad.addColorStop(0.5, "#FAF5E8");
  bgGrad.addColorStop(1, "#F4ECDC");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  const glowGrad = ctx.createRadialGradient(
    width / 2,
    height / 2 - 20,
    60,
    width / 2,
    height / 2 - 20,
    880
  );
  glowGrad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
  glowGrad.addColorStop(0.55, "rgba(255, 253, 245, 0.34)");
  glowGrad.addColorStop(1, "rgba(255, 253, 245, 0)");
  ctx.fillStyle = glowGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Dual Security Watermarks (Diagonal Text + Centered Crest, Clipped Inside Border)
  drawDualWatermarks(ctx, width, height, logoImg);

  // 3. Designer Guilloche Border + Gold Inner Frame + Corner Flourishes
  drawGuillocheBorder(ctx, width, height);

  // 4. Stacked 2-Line Centered Header (Circular Crest on Line 1, Brand Title on Line 2)
  const logoSize = 146;
  if (logoImg) {
    ctx.drawImage(logoImg, width / 2 - logoSize / 2, 128, logoSize, logoSize);
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#0B2241";
  ctx.font = "700 42px Georgia, 'Times New Roman', serif";
  ctx.fillText("WEBHEAD TECHNOLOGIES", width / 2, 322);

  const divisionText = (cert.division || "Enterprise Division").toUpperCase();
  ctx.fillStyle = "#1E3A5F";
  ctx.font = "600 23px Arial, Helvetica, sans-serif";
  ctx.fillText(divisionText, width / 2, 358);

  const divW = ctx.measureText(divisionText).width;
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - divW / 2 - 110, 350);
  ctx.lineTo(width / 2 - divW / 2 - 18, 350);
  ctx.moveTo(width / 2 + divW / 2 + 18, 350);
  ctx.lineTo(width / 2 + divW / 2 + 110, 350);
  ctx.stroke();

  // 5. Broad Single-Line Title Banner ("CERTIFICATE OF COMPLETION")
  const titleY = 478;
  drawTitleScrollworkBanner(ctx, width, titleY - 14);

  ctx.textAlign = "center";
  ctx.fillStyle = "#0B2241";
  ctx.font = "700 62px Georgia, 'Times New Roman', serif";
  ctx.fillText("CERTIFICATE OF COMPLETION", width / 2, titleY);

  // 6. "This is to certify that"
  ctx.fillStyle = "#111827";
  ctx.font = '400 48px "Great Vibes", "Brush Script MT", Georgia, cursive';
  ctx.fillText("This is to certify that", width / 2, 616);

  // 7. Candidate Name (Small-Sized Refined Script Font)
  const candidateName = cert.candidateName || "Candidate Name";
  ctx.fillStyle = "#0B1730";
  fitTextFont(
    ctx,
    candidateName,
    74,
    46,
    1300,
    (size) => `400 ${size}px "Great Vibes", "Brush Script MT", Georgia, cursive`
  );
  ctx.fillText(candidateName, width / 2, 712);

  // Ornamental gold divider beneath candidate name
  drawSmallFlourishDivider(ctx, width / 2, 748);

  // 8. Connector Line
  ctx.textAlign = "center";
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 32px Arial, Helvetica, sans-serif";
  ctx.fillText("is certified by WebHead Technologies as", width / 2, 824);

  // 9. Course / Program Title
  const courseTitle = cert.courseTitle || "Certification Program";
  drawStyledCourseTitle(ctx, courseTitle, width / 2, 886);

  // 10. Grade Line
  ctx.textAlign = "center";
  ctx.fillStyle = "#1F2937";
  ctx.font = "500 34px Arial, Helvetica, sans-serif";
  ctx.fillText(`with ${cert.grade || "Grade A"}`, width / 2, 942);

  // 11. Course Duration / Crash Course Pill
  const durationLine = formatDurationSummary(cert);
  if (durationLine) {
    fitTextFont(
      ctx,
      durationLine,
      25,
      18,
      1280,
      (size) => `600 ${size}px Arial, Helvetica, sans-serif`
    );
    const textWidth = ctx.measureText(durationLine).width;
    const pillW = Math.min(1360, textWidth + 76);
    const pillH = 52;
    const pillX = width / 2 - pillW / 2;
    const pillY = 978;

    ctx.save();
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 26);
    ctx.fillStyle = "rgba(197, 160, 89, 0.10)";
    ctx.fill();
    ctx.strokeStyle = "#C5A059";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = "#1E3A5F";
    ctx.textAlign = "center";
    ctx.fillText(durationLine, width / 2, pillY + 35);
    ctx.restore();
  }

  // 12. Embossed Engraved Gold Seal (Bottom-Left)
  drawGoldSeal(ctx, 356, 1086);

  // 13. Certificate ID & Issue Date Row (With Subtle Gold Underlines)
  const certIdText = cert.certificateId || "AUTO-GENERATED";
  const dateText = cert.issueDate || "--";
  const metaY = 1094;

  ctx.textAlign = "left";
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Certificate ID:", 616, metaY);
  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(certIdText, 796, metaY);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(616, metaY + 14);
  ctx.lineTo(1040, metaY + 14);
  ctx.stroke();

  ctx.fillStyle = "#1F2937";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Date:", 1146, metaY);
  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(dateText, 1226, metaY);

  ctx.beginPath();
  ctx.moveTo(1146, metaY + 14);
  ctx.lineTo(1378, metaY + 14);
  ctx.stroke();

  // 14. Official Signature Block (Bottom-Right — Transparent Custom Ink, "WebHead Technologies")
  const sigCenterX = 1575;
  const sigLineY = 1178;

  if (sigImg) {
    const transparentSig = createTransparentSignature(sigImg);
    const drawW = 370;
    const drawH = Math.round(
      (transparentSig.height / transparentSig.width) * drawW
    );
    ctx.drawImage(
      transparentSig,
      sigCenterX - drawW / 2,
      sigLineY - drawH + 10,
      drawW,
      drawH
    );
  }

  ctx.strokeStyle = "#B8974E";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(sigCenterX - 185, sigLineY);
  ctx.lineTo(sigCenterX + 185, sigLineY);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#1F2937";
  ctx.font = "600 26px Arial, Helvetica, sans-serif";
  ctx.fillText("WebHead Technologies", sigCenterX, sigLineY + 38);

  // 15. Bottom Verification Line
  const prefix = "The Certificate ID can be verified at ";
  const urlPart = "webhead.co.in/verify";
  const suffix = " to check the authenticity of this certificate";

  ctx.font = "400 23px Arial, Helvetica, sans-serif";
  const w1 = ctx.measureText(prefix).width;
  const w3 = ctx.measureText(suffix).width;
  ctx.font = "700 23px Arial, Helvetica, sans-serif";
  const w2 = ctx.measureText(urlPart).width;

  const totalW = w1 + w2 + w3;
  let cursorX = width / 2 - totalW / 2;
  const footerY = 1288;

  ctx.textAlign = "left";
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 23px Arial, Helvetica, sans-serif";
  ctx.fillText(prefix, cursorX, footerY);
  cursorX += w1;

  ctx.fillStyle = "#0B1730";
  ctx.font = "700 23px Arial, Helvetica, sans-serif";
  ctx.fillText(urlPart, cursorX, footerY);
  cursorX += w2;

  ctx.fillStyle = "#1F2937";
  ctx.font = "400 23px Arial, Helvetica, sans-serif";
  ctx.fillText(suffix, cursorX, footerY);

  return canvas.toDataURL("image/png");
}