import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 },
      )
    }

    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 },
      )
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY
    if (!accessKey) {
      console.error("[v0] WEB3FORMS_ACCESS_KEY is not set")
      return NextResponse.json(
        { success: false, message: "Contact form is not configured. Please try again later." },
        { status: 500 },
      )
    }

    // Send via Web3Forms API
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `New Portfolio Contact: ${name}`,
        from_name: "MuluxLabs Portfolio",
        name,
        email,
        message,
        // Auto-reply to sender
        autoresponse: true,
        autoresponse_subject: "Thank you for reaching out - MuluxLabs",
        autoresponse_from: "MuluxLabs Portfolio",
        autoresponse_message: `Hi ${name},\n\nThank you for getting in touch! I have received your message and will get back to you within 1-2 working days.\n\nHere is a copy of your message:\n"${message}"\n\nBest regards,\nMulubrhan Legesse\nSoftware Engineer | MuluxLabs\nhttps://www.linkedin.com/in/mulubrhan-legesse/`,
      }),
    })

    const data = await response.json()

    if (data.success) {
      return NextResponse.json({
        success: true,
        message: "Message sent successfully!",
      })
    } else {
      return NextResponse.json(
        { success: false, message: "Failed to send message. Please try again." },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("[v0] Contact form error:", error)
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again later." },
      { status: 500 },
    )
  }
}
