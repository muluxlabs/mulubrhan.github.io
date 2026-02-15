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
      console.log("[v0] WEB3FORMS_ACCESS_KEY is missing from env")
      return NextResponse.json(
        { success: false, message: "Contact form is not configured. Please try again later." },
        { status: 500 },
      )
    }

    console.log("[v0] Access key present, length:", accessKey.length)
    console.log("[v0] Submitting to Web3Forms for:", email)

    // Send the main notification email to the site owner via Web3Forms
    const formData = new FormData()
    formData.append("access_key", accessKey)
    formData.append("subject", `New Portfolio Contact: ${name}`)
    formData.append("from_name", "MuluxLabs Portfolio")
    formData.append("name", name)
    formData.append("email", email)
    formData.append("message", message)

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    })

    const data = await response.json()
    console.log("[v0] Web3Forms response:", JSON.stringify(data))

    if (data.success) {
      return NextResponse.json({
        success: true,
        message: "Message sent successfully!",
      })
    } else {
      console.log("[v0] Web3Forms failed:", data.message)
      return NextResponse.json(
        { success: false, message: data.message || "Failed to send message. Please try again." },
        { status: 500 },
      )
    }
  } catch (error) {
    console.log("[v0] Contact form error:", error)
    return NextResponse.json(
      { success: false, message: "An unexpected error occurred. Please try again later." },
      { status: 500 },
    )
  }
}
