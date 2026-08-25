import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, budget, timeline, message, subject } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
    }

    // Basic honeypot could be added
    const to = process.env.CONTACT_TO || "choskyjimenez@outlook.com";
    const from = process.env.SMTP_FROM || process.env.SMTP_USER || "noreply@chosky24.com";

    // If no SMTP configured, simulate success but log
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log("=== CHOSKY CONTACT (SIMULATED - no SMTP env) ===");
      console.log({ to, name, email, company, budget, timeline, message, subject });
      console.log(`Would send to ${to} via nodemailer`);
      // Still return success so UI works
      return NextResponse.json({
        ok: true,
        simulated: true,
        message: "Mensaje recibido (modo demo). Configura SMTP_HOST/SMTP_USER/SMTP_PASS para envío real a " + to,
      });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const html = `
      <div style="font-family:Inter,Arial,sans-serif; max-width:640px; margin:0 auto; background:#0C0C11; color:#FBF7FC; padding:32px; border-radius:16px;">
        <div style="border-left:4px solid #F80080; padding-left:16px; margin-bottom:24px;">
          <h1 style="margin:0; color:#F80080; font-size:22px; letter-spacing:0.12em; text-transform:uppercase;">Nuevo contacto — Chosky 21</h1>
          <p style="margin:4px 0 0; color:#BEB9C2; font-size:12px; letter-spacing:0.2em; text-transform:uppercase;">Portafolio web • ${new Date().toLocaleString("es-MX")}</p>
        </div>
        <table style="width:100%; border-collapse:collapse; font-size:14px;">
          <tr><td style="padding:8px 0; color:#BEB9C2; width:120px;">Nombre</td><td style="padding:8px 0; font-weight:600;">${name}</td></tr>
          <tr><td style="padding:8px 0; color:#BEB9C2;">Email</td><td style="padding:8px 0;"><a href="mailto:${email}" style="color:#00A0F8;">${email}</a></td></tr>
          ${company ? `<tr><td style="padding:8px 0; color:#BEB9C2;">Empresa</td><td style="padding:8px 0;">${company}</td></tr>` : ""}
          ${budget ? `<tr><td style="padding:8px 0; color:#BEB9C2;">Presupuesto</td><td style="padding:8px 0;">${budget}</td></tr>` : ""}
          ${timeline ? `<tr><td style="padding:8px 0; color:#BEB9C2;">Timeline</td><td style="padding:8px 0;">${timeline}</td></tr>` : ""}
          ${subject ? `<tr><td style="padding:8px 0; color:#BEB9C2;">Asunto</td><td style="padding:8px 0;">${subject}</td></tr>` : ""}
        </table>
        <div style="margin-top:24px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.08); padding:20px; border-radius:12px;">
          <p style="margin:0 0 8px; font-size:12px; letter-spacing:0.2em; text-transform:uppercase; color:#F80080;">Mensaje</p>
          <p style="margin:0; line-height:1.7; white-space:pre-wrap;">${message}</p>
        </div>
        <p style="margin-top:24px; font-size:11px; color:#6B7280;">Responder directamente a ${email} para contactar al prospecto.</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Chosky 21 Web" <${from}>`,
      to,
      replyTo: email,
      subject: subject ? `[Chosky21] ${subject} — ${name}` : `[Chosky21] Nuevo contacto de ${name}`,
      html,
      text: `${name} <${email}> ${company ? `(${company})` : ""}\nBudget: ${budget || "-"} Timeline: ${timeline || "-"}\n\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("contact error", err);
    return NextResponse.json({ error: "Error enviando mensaje", details: err.message }, { status: 500 });
  }
}
