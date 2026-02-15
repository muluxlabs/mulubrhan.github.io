import { NextResponse } from "next/server"

export async function POST(request: Request) {
  let body: { name?: string; email?: string; message?: string }

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request." },
      { status: 400 },
    )
  }

  const { name, email, message } = body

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

  const web3formsKey =
    process.env.WEB3FORMS_ACCESS_KEY ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

  if (!web3formsKey) {
    return NextResponse.json(
      { success: false, message: "Contact form is not configured." },
      { status: 500 },
    )
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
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

    const data = await res.json()

    if (!res.ok || !data.success) {
      return NextResponse.json(
        { success: false, message: "Failed to send message. Please try again." },
        { status: 500 },
      )
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "Failed to send message. Please try again." },
      { status: 500 },
    )
  }

  return NextResponse.json({
    success: true,
    message: "Message sent successfully!",
  })
}
