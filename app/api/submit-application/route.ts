import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildUserEmail, buildAdminEmail, type ApplicationData } from "@/app/lib/emailTemplates";

function getTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export async function POST(req: NextRequest) {
  let data: ApplicationData;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!data.firstName || !data.email) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 422 });
  }

  const from = `"${process.env.FROM_NAME ?? "Winstone Finance"}" <${process.env.FROM_EMAIL ?? "no-reply@winstonefinance.co.nz"}>`;
  const adminEmail = process.env.ADMIN_EMAIL ?? "info@winstonefinance.co.nz";

  try {
    const transporter = getTransporter();

    await transporter.sendMail({
      from,
      to: data.email,
      subject: "Your Winstone Finance Application — We've Received It!",
      html: buildUserEmail(data),
    });

    await transporter.sendMail({
      from,
      to: adminEmail,
      subject: `New Finance Application — ${data.firstName} ${data.lastName}`,
      html: buildAdminEmail(data),
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Email send error:", err);
    return NextResponse.json({ error: "Failed to send emails" }, { status: 500 });
  }
}
