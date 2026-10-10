
import nodemailer from "nodemailer";

const clean = (value, maxLength = 5000) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const {
    fullName,
    email,
    phone,
    service,
    company,
    message,
    website,
  } = req.body || {};

  // Silently discard basic honeypot bot submissions.
  if (clean(website, 200)) {
    return res.status(200).json({ message: "Message received." });
  }

  const name = clean(fullName, 100);
  const senderEmail = clean(email, 254);
  const senderPhone = clean(phone, 30);
  const selectedService = clean(service, 100);
  const organization = clean(company, 150);
  const projectMessage = clean(message, 5000);

  if (
    !name ||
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
    console.error("Contact email environment variables are missing.");

    return res.status(500).json({
      message: "Email service is not configured yet. Please try again later.",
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

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(senderEmail);
    const safePhone = escapeHtml(senderPhone || "Not provided");
    const safeService = escapeHtml(selectedService);
    const safeCompany = escapeHtml(organization || "Not provided");
    const safeMessage = escapeHtml(projectMessage);

    await transporter.sendMail({
      from: {
        name: "Webhead Technologies Website",
        address: process.env.SMTP_USER,
      },
      to: process.env.CONTACT_TO,
      replyTo: senderEmail,
      subject: `New Website Enquiry: ${selectedService}`,
      text: [
        "New enquiry from the Webhead Technologies website",
        "",
        `Name: ${name}`,
        `Email: ${senderEmail}`,
        `Phone: ${senderPhone || "Not provided"}`,
        `Service: ${selectedService}`,
        `Company: ${organization || "Not provided"}`,
        "",
        "Message:",
        projectMessage,
      ].join("\n"),
      html: `
        <h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Service:</strong> ${safeService}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage.replace(/\n/g, "<br>")}</p>
      `,
    });

    return res.status(200).json({
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact email delivery failed:", error.message);

    return res.status(500).json({
      message: "We couldn't send your message. Please try again later.",
    });
  }
}
