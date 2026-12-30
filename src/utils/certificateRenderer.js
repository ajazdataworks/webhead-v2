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

function fitTextFont(ctx, text, baseSize, minSize, maxWidth, fontTemplate) {
  let size = baseSize;
  ctx.font = fontTemplate(size);
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = fontTemplate(size);
  }
  return size;
}

function drawGuillocheBorder(ctx, width, height) {
  // Subtle braided outer navy pattern
  ctx.save();
  ctx.strokeStyle = "#2A4A73";
  ctx.lineWidth = 1.6;
  const pad = 26;
  const waveAmp = 10;
  const step = 18;

  // Top & Bottom wave chains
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

  // Left & Right wave chains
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

  // Crisp inner triple framing (Navy + Sunset Orange + Gold)
  ctx.strokeStyle = "#1E3A5F";
  ctx.lineWidth = 5;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  ctx.strokeStyle = "#F26522";
  ctx.lineWidth = 3.5;
  ctx.strokeRect(66, 66, width - 132, height - 132);

  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2;
  ctx.strokeRect(82, 82, width - 164, height - 164);

  // Corner gold brackets
  const corners = [
    [98, 98, 1, 1],
    [width - 98, 98, -1, 1],
    [98, height - 98, 1, -1],
    [width - 98, height - 98, -1, -1],
  ];
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 3;
  corners.forEach(([cx, cy, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 64);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 64, cy);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx + dx * 20, cy + dy * 20, 6, 0, Math.PI * 2);
    ctx.stroke();
  });
}

function drawGoldSeal(ctx, cx, cy) {
  ctx.save();

  // Left & Right ribbons
  ctx.fillStyle = "#B88924";
  ctx.beginPath();
  ctx.moveTo(cx - 42, cy + 72);
  ctx.lineTo(cx - 70, cy + 168);
  ctx.lineTo(cx - 26, cy + 144);
  ctx.lineTo(cx - 4, cy + 170);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#C99A2E";
  ctx.beginPath();
  ctx.moveTo(cx + 42, cy + 72);
  ctx.lineTo(cx + 70, cy + 168);
  ctx.lineTo(cx + 26, cy + 144);
  ctx.lineTo(cx + 4, cy + 170);
  ctx.closePath();
  ctx.fill();

  // Scalloped gold medal edge
  const outerR = 98;
  const innerR = 88;
  const spikes = 24;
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
    cx - 24,
    cy - 24,
    12,
    cx,
    cy,
    outerR
  );
  sealGrad.addColorStop(0, "#FAF0BE");
  sealGrad.addColorStop(0.55, "#D9B24C");
  sealGrad.addColorStop(1, "#9B741B");
  ctx.fillStyle = sealGrad;
  ctx.fill();

  // Inner embossed rings
  ctx.strokeStyle = "#FFF7D6";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 74, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#8C6514";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.stroke();

  // Clean centered 5-point embossed star (zero distorted micro-text)
  ctx.fillStyle = "#8C6514";
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? 34 : 15;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  ctx.restore();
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
  ]);

  // Warm Ivory Parchment Background
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, "#FFFDF9");
  bgGrad.addColorStop(0.5, "#FAF6EE");
  bgGrad.addColorStop(1, "#F4EDE2");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  drawGuillocheBorder(ctx, width, height);

  // Header: Official WebHead Crest Logo + Brand Lockup
  const logoSize = 148;
  const lockupLeft = width / 2 - 338;
  if (logoImg) {
    ctx.drawImage(logoImg, lockupLeft, 128, logoSize, logoSize);
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#0B1730";
  ctx.font = "800 58px Arial, Helvetica, sans-serif";
  ctx.fillText("WEBHEAD", lockupLeft + 174, 192);

  ctx.fillStyle = "#1E3A5F";
  ctx.font = "700 36px Arial, Helvetica, sans-serif";
  ctx.fillText("TECHNOLOGIES", lockupLeft + 176, 234);

  ctx.fillStyle = "#2F4F75";
  ctx.font = "600 22px Arial, Helvetica, sans-serif";
  ctx.fillText(
    (cert.division || "Enterprise Division").toUpperCase(),
    lockupLeft + 178,
    268
  );

  // Main Certificate Heading
  ctx.textAlign = "center";
  ctx.fillStyle = "#111827";
  ctx.font = "700 54px Georgia, 'Times New Roman', serif";
  ctx.fillText("ENTERPRISE CERTIFICATE OF COMPLETION", width / 2, 392);

  // Center Gold Ornamental Rule
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 300, 430);
  ctx.lineTo(width / 2 + 300, 430);
  ctx.stroke();

  ctx.fillStyle = "#C5A059";
  ctx.beginPath();
  ctx.arc(width / 2, 430, 6, 0, Math.PI * 2);
  ctx.fill();

  // "This is to certify that"
  ctx.fillStyle = "#374151";
  ctx.font = "italic 34px Georgia, 'Times New Roman', serif";
  ctx.fillText("This is to certify that", width / 2, 505);

  // Candidate Name — Standard Serif, Reduced & Balanced Size
  const candidateName = cert.candidateName || "Candidate Name";
  ctx.fillStyle = "#0B1730";
  fitTextFont(
    ctx,
    candidateName,
    60,
    38,
    1320,
    (size) => `700 ${size}px Georgia, 'Times New Roman', serif`
  );
  ctx.fillText(candidateName, width / 2, 600);

  const nameWidth = Math.min(
    1120,
    Math.max(620, ctx.measureText(candidateName).width + 90)
  );
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - nameWidth / 2, 626);
  ctx.lineTo(width / 2 + nameWidth / 2, 626);
  ctx.stroke();

  // Certification Connector
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 32px Arial, Helvetica, sans-serif";
  ctx.fillText("is certified by WebHead Technologies as", width / 2, 696);

  // Course / Program Title
  const courseTitle = cert.courseTitle || "Certification Program";
  ctx.fillStyle = "#0B1730";
  fitTextFont(
    ctx,
    courseTitle,
    46,
    30,
    1360,
    (size) => `700 ${size}px Arial, Helvetica, sans-serif`
  );
  ctx.fillText(courseTitle, width / 2, 770);

  const courseWidth = Math.min(
    1140,
    Math.max(520, ctx.measureText(courseTitle).width + 30)
  );
  ctx.strokeStyle = "#F26522";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(width / 2 - courseWidth / 2, 792);
  ctx.lineTo(width / 2 + courseWidth / 2, 792);
  ctx.stroke();

  // Grade Line
  ctx.fillStyle = "#1F2937";
  ctx.font = "500 34px Arial, Helvetica, sans-serif";
  ctx.fillText(`with ${cert.grade || "Grade A"}`, width / 2, 856);

  // Embossed Gold Seal (Bottom-Left)
  drawGoldSeal(ctx, 326, 1082);

  // Certificate ID & Issue Date (Center Row)
  const certIdText = cert.certificateId || "AUTO-GENERATED";
  const dateText = cert.issueDate || "--";

  ctx.textAlign = "left";
  ctx.fillStyle = "#1F2937";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Certificate ID:", 582, 988);
  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(certIdText, 768, 988);

  ctx.fillStyle = "#1F2937";
  ctx.font = "400 28px Arial, Helvetica, sans-serif";
  ctx.fillText("Date:", 1088, 988);
  ctx.font = "700 28px Arial, Helvetica, sans-serif";
  ctx.fillStyle = "#0B1730";
  ctx.fillText(dateText, 1170, 988);

  // Official Signature Block (Bottom-Right — "WebHead Technologies" only)
  const sigCenterX = 1575;
  const sigLineY = 1152;

  if (sigImg) {
    // Crop top 74% to exclude "Chief Executive Officer (CEO)" and multiply-blend white away
    const srcW = sigImg.width;
    const srcH = Math.round(sigImg.height * 0.74);
    const drawW = 390;
    const drawH = Math.round((srcH / srcW) * drawW);
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.drawImage(
      sigImg,
      0,
      0,
      srcW,
      srcH,
      sigCenterX - drawW / 2,
      sigLineY - drawH + 8,
      drawW,
      drawH
    );
    ctx.restore();
  }

  ctx.strokeStyle = "#B8974E";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sigCenterX - 190, sigLineY);
  ctx.lineTo(sigCenterX + 190, sigLineY);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#1F2937";
  ctx.font = "600 27px Arial, Helvetica, sans-serif";
  ctx.fillText("WebHead Technologies", sigCenterX, sigLineY + 42);

  // Bottom Verification Line
  ctx.textAlign = "center";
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
  const footerY = 1296;

  ctx.textAlign = "left";
  ctx.fillStyle = "#374151";
  ctx.font = "400 23px Arial, Helvetica, sans-serif";
  ctx.fillText(prefix, cursorX, footerY);
  cursorX += w1;

  ctx.fillStyle = "#0B1730";
  ctx.font = "700 23px Arial, Helvetica, sans-serif";
  ctx.fillText(urlPart, cursorX, footerY);
  cursorX += w2;

  ctx.fillStyle = "#374151";
  ctx.font = "400 23px Arial, Helvetica, sans-serif";
  ctx.fillText(suffix, cursorX, footerY);

  return canvas.toDataURL("image/png");
}