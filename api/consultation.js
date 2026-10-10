
import nodemailer from "nodemailer";

const clean = (value, maxLength = 3000) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const { name, email, phone, service, message, website } = req.body || {};

  // Silently discard basic bot submissions.
  if (clean(website, 200)) {
    return res.status(200).json({ message: "Request received." });
  }

  const fullName = clean(name, 100);
  const senderEmail = clean(email, 254);
  const senderPhone = clean(phone, 30);
  const selectedService = clean(service, 100);
  const projectMessage = clean(message, 3000);

  if (
    !fullName ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail) ||
    !selectedService ||
    projectMessage.length < 10
  ) {
    return res.status(400).json({
      message: "Please check the required fields and try again.",
    });
  }

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS ||
    !process.env.CONTACT_TO
  ) {
    console.error("Consultation email environment variables are missing.");

    return res.status(500).json({
      message: "Email service is temporarily unavailable.",
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== "false",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: {
        name: "Webhead Technologies Consultations",
        address: process.env.SMTP_USER,
      },
      to: process.env.CONTACT_TO,
      replyTo: senderEmail,
      subject: `Consultation Request: ${selectedService}`,
      text: [
        "New consultation request from the Webhead Technologies website",
        "",
        `Name: ${fullName}`,
        `Email: ${senderEmail}`,
        `Phone: ${senderPhone || "Not provided"}`,
        `Service: ${selectedService}`,
        "",
        "Project details:",
        projectMessage,
      ].join("\n"),
    });

    return res.status(200).json({
      message: "Your consultation request has been sent successfully.",
    });
  } catch (error) {
    console.error("Consultation email delivery failed:", error.message);

    return res.status(500).json({
      message: "We couldn't send your request. Please try again later.",
    });
  }
}
