import { NextResponse } from "next/server"

export async function POST(request: Request) {
  console.log("[v0] Contact API route hit")

  let body: { name?: string; email?: string; message?: string }

  // ── Parse body ──
  try {
    body = await request.json()
    console.log("[v0] Body parsed:", JSON.stringify(body))
  } catch (err) {
    console.log("[v0] Failed to parse body:", err)
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 },
    )
  }

  const { name, email, message } = body

  // ── Validation ──
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { success: false, message: "All fields are required." },
      { status: 400 },
    )
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { success: false, message: "Invalid email address." },
      { status: 400 },
    )
  }

  // ── Step 1: Send admin notification via Web3Forms ──
  const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  console.log("[v0] Web3Forms key exists:", !!web3formsKey)

  if (!web3formsKey) {
    return NextResponse.json(
      { success: false, message: "Contact form is not configured. Please contact the site admin." },
      { status: 500 },
    )
  }

  try {
    const adminRes = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: `New Portfolio Contact from ${name.trim()}`,
        from_name: "MuluxLabs Portfolio",
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }),
    })

    const adminText = await adminRes.text()
    console.log("[v0] Web3Forms status:", adminRes.status, "response:", adminText)

    let adminData: { success?: boolean }
    try {
      adminData = JSON.parse(adminText)
    } catch {
      console.log("[v0] Web3Forms returned non-JSON")
      adminData = { success: false }
    }

    if (!adminRes.ok || !adminData.success) {
      return NextResponse.json(
        { success: false, message: "Failed to send message. Please try again." },
        { status: 500 },
      )
    }
  } catch (err) {
    console.log("[v0] Web3Forms fetch error:", err)
    return NextResponse.json(
      { success: false, message: "Failed to send message. Please try again." },
      { status: 500 },
    )
  }

  // ── Step 2: Send confirmation email to client via Resend REST API ──
  let confirmationSent = false
  const resendKey = process.env.RESEND_API_KEY
  console.log("[v0] Resend key exists:", !!resendKey)

  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "MuluxLabs <onboarding@resend.dev>",
          to: [email.trim()],
          subject: "Thank you for contacting MuluxLabs",
          html: buildConfirmationEmail(name.trim(), message.trim()),
        }),
      })

      const resendText = await resendRes.text()
      console.log("[v0] Resend status:", resendRes.status, "response:", resendText)
      confirmationSent = resendRes.ok
    } catch (err) {
      console.log("[v0] Resend fetch error:", err)
      // Non-critical -- admin already received the notification
    }
  }

  console.log("[v0] Done. confirmationSent:", confirmationSent)

  return NextResponse.json({
    success: true,
    confirmationSent,
    message: confirmationSent
      ? "Message sent! A confirmation email has been sent to your inbox."
      : "Message sent successfully! We will get back to you within 1-2 working days.",
  })
}

function buildConfirmationEmail(name: string, message: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0f172a;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background-color:#1e293b;border-radius:16px;overflow:hidden;border:1px solid #334155;">
        <tr>
          <td style="background:linear-gradient(135deg,#3b82f6,#06b6d4);padding:32px 40px;text-align:center;">
            <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:600;">MuluxLabs</h1>
            <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Software Engineering &amp; Digital Solutions</p>
          </td>
        </tr>
        <tr>
          <td style="padding:40px;">
            <h2 style="margin:0 0 16px;color:#f1f5f9;font-size:20px;">Hello ${name},</h2>
            <p style="margin:0 0 20px;color:#94a3b8;font-size:15px;line-height:1.6;">
              Thank you for reaching out. Your message has been received successfully and I appreciate you taking the time to contact me.
            </p>
            <p style="margin:0 0 24px;color:#94a3b8;font-size:15px;line-height:1.6;">
              I will review your message carefully and get back to you within <strong style="color:#f1f5f9;">1&ndash;2 working days</strong>.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0f172a;border-radius:12px;border:1px solid #334155;">
              <tr><td style="padding:24px;">
                <p style="margin:0 0 8px;color:#64748b;font-size:12px;text-transform:uppercase;letter-spacing:1px;font-weight:600;">Your Message</p>
                <p style="margin:0;color:#cbd5e1;font-size:14px;line-height:1.6;white-space:pre-wrap;">${message}</p>
              </td></tr>
            </table>
            <p style="margin:24px 0 0;color:#94a3b8;font-size:14px;line-height:1.6;">
              For urgent matters, reach me on <a href="https://www.linkedin.com/in/mulubrhan-legesse/" style="color:#3b82f6;text-decoration:none;">LinkedIn</a>.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 40px;border-top:1px solid #334155;text-align:center;">
            <p style="margin:0 0 8px;color:#64748b;font-size:13px;">Best regards,</p>
            <p style="margin:0 0 16px;color:#f1f5f9;font-size:15px;font-weight:600;">Mulubrhan Legesse</p>
            <p style="margin:0;color:#475569;font-size:12px;">
              <a href="https://github.com/muluxlabs" style="color:#3b82f6;text-decoration:none;margin:0 8px;">GitHub</a> &middot;
              <a href="https://www.linkedin.com/in/mulubrhan-legesse/" style="color:#3b82f6;text-decoration:none;margin:0 8px;">LinkedIn</a> &middot;
              <a href="mailto:legesse.mulubrhan@gmail.com" style="color:#3b82f6;text-decoration:none;margin:0 8px;">Email</a>
            </p>
          </td>
        </tr>
      </table>
      <p style="margin:24px 0 0;color:#475569;font-size:11px;text-align:center;">This is an automated confirmation. Please do not reply to this email.</p>
    </td></tr>
  </table>
</body>
</html>`
}
