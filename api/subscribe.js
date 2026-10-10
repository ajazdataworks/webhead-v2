
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed." });
  }

  const email =
    typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({
      message: "Please enter a valid email address.",
    });
  }

  if (
    !process.env.SMTP_HOST ||
    !process.env.SMTP_USER ||
    !process.env.SMTP_PASS ||
    !process.env.CONTACT_TO
  ) {
    console.error("Newsletter email environment variables are missing.");

    return res.status(500).json({
      message: "The subscription service is not configured yet.",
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
        name: "Webhead Technologies Newsletter",
        address: process.env.SMTP_USER,
      },
      to: process.env.CONTACT_TO,
      replyTo: email,
      subject: "New Newsletter Subscription",
      text: [
        "A new newsletter subscription request was received.",
        "",
        `Subscriber email: ${email}`,
        "",
        "Please add this address to the newsletter list only if the subscriber has provided the appropriate consent.",
      ].join("\n"),
    });

    return res.status(200).json({
      message: "Subscription request received.",
    });
  } catch (error) {
    console.error("Newsletter email delivery failed:", error.message);

    return res.status(500).json({
      message: "Unable to process your subscription right now.",
    });
  }
}
