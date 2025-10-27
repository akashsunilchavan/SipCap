import { type NextRequest, NextResponse } from "next/server"

// Email template for admin notification
const createAdminEmailTemplate = (data: any) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>New Loan Application Received</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 800px; margin: 0 auto; padding: 20px; }
            .header { background-color: #1e40af; color: white; padding: 20px; text-align: center; }
            .section { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
            .section h3 { color: #1e40af; margin-top: 0; }
            .field { margin: 10px 0; }
            .field strong { display: inline-block; width: 200px; }
            .buyer-item { background-color: #f8f9fa; padding: 15px; margin: 10px 0; border-radius: 5px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>New Fix and Flip Loan Application</h1>
                <p>Application ID: ${data.applicationId}</p>
                <p>Submitted: ${new Date(data.submittedAt).toLocaleString()}</p>
            </div>

            <div class="section">
                <h3>Contact Information</h3>
                ${
                  data.contact
                    ?.map(
                      (contact: any) => `
                    <div class="field"><strong>Phone:</strong> ${contact.phone || "N/A"}</div>
                    <div class="field"><strong>Email:</strong> ${contact.email || "N/A"}</div>
                    <div class="field"><strong>Website:</strong> ${contact.website || "N/A"}</div>
                `,
                    )
                    .join("") || "No contact information provided"
                }
            </div>

            <div class="section">
                <h3>Company Information</h3>
                ${
                  data.company
                    ?.map(
                      (company: any) => `
                    <div class="field"><strong>Company Name:</strong> ${company.name || "N/A"}</div>
                    <div class="field"><strong>Type:</strong> ${company.typeOfCompany || "N/A"}</div>
                    <div class="field"><strong>Industry:</strong> ${company.industry || "N/A"}</div>
                    <div class="field"><strong>Established:</strong> ${company.dateEstablished || "N/A"}</div>
                `,
                    )
                    .join("") || "No company information provided"
                }
            </div>

            <div class="section">
                <h3>Address Information</h3>
                ${
                  data.address
                    ?.map(
                      (address: any) => `
                    <div class="field"><strong>Street:</strong> ${address.street || "N/A"}</div>
                    <div class="field"><strong>City:</strong> ${address.city || "N/A"}</div>
                    <div class="field"><strong>State:</strong> ${address.state || "N/A"}</div>
                    <div class="field"><strong>Postal Code:</strong> ${address.postalCode || "N/A"}</div>
                    <div class="field"><strong>Country:</strong> ${address.country || "N/A"}</div>
                `,
                    )
                    .join("") || "No address information provided"
                }
            </div>

            <div class="section">
                <h3>Financial Information</h3>
                ${
                  data.financial
                    ?.map(
                      (financial: any) => `
                    <h4>Turnover</h4>
                    <div class="field"><strong>Last Year:</strong> ${financial.turnoverLastYear || "N/A"} ${financial.turnoverCurrency || ""}</div>
                    <div class="field"><strong>Current Year:</strong> ${financial.turnoverCurrentYear || "N/A"} ${financial.turnoverCurrency || ""}</div>
                    <div class="field"><strong>Next Year:</strong> ${financial.turnoverNextYear || "N/A"} ${financial.turnoverCurrency || ""}</div>
                    
                    <h4>Export Turnover</h4>
                    <div class="field"><strong>Last Year:</strong> ${financial.exportLastYear || "N/A"} ${financial.exportCurrency || ""}</div>
                    <div class="field"><strong>Current Year:</strong> ${financial.exportCurrentYear || "N/A"} ${financial.exportCurrency || ""}</div>
                    <div class="field"><strong>Next Year:</strong> ${financial.exportNextYear || "N/A"} ${financial.exportCurrency || ""}</div>
                    
                    <div class="field"><strong>Existing Factoring Companies:</strong> ${financial.factoringCompanies || "None"}</div>
                `,
                    )
                    .join("") || "No financial information provided"
                }
            </div>

            <div class="section">
                <h3>Factoring Information</h3>
                ${
                  data.factoring
                    ?.map(
                      (factoring: any) => `
                    <div class="field"><strong>Type:</strong> ${factoring.factoringType || "N/A"}</div>
                    <div class="field"><strong>Experience:</strong> ${factoring.experienceYears || "N/A"}</div>
                    <div class="field"><strong>Current Volume:</strong> $${factoring.currentVolume || "N/A"}</div>
                    <div class="field"><strong>Expected Volume:</strong> $${factoring.expectedVolume || "N/A"}</div>
                `,
                    )
                    .join("") || "No factoring information provided"
                }
            </div>

            <div class="section">
                <h3>Buyers Information</h3>
                ${
                  data.buyers
                    ?.map(
                      (buyer: any, index: number) => `
                    <div class="buyer-item">
                        <h4>Buyer ${index + 1}</h4>
                        <div class="field"><strong>Name:</strong> ${buyer.name || "N/A"}</div>
                        <div class="field"><strong>Country:</strong> ${buyer.country || "N/A"}</div>
                        <div class="field"><strong>Industry:</strong> ${buyer.industry || "N/A"}</div>
                        <div class="field"><strong>Relationship:</strong> ${buyer.relationshipYears || "N/A"}</div>
                        <div class="field"><strong>Avg Order Value:</strong> $${buyer.averageOrderValue || "N/A"}</div>
                    </div>
                `,
                    )
                    .join("") || "No buyer information provided"
                }
            </div>
        </div>
    </body>
    </html>
  `
}

// Email template for user confirmation
const createUserEmailTemplate = (data: any) => {
  const companyName = data.company?.[0]?.name || "Your Company"
  return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <title>Application Received - Thank You</title>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #1e40af; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background-color: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
            .success-icon { font-size: 48px; color: #10b981; margin-bottom: 20px; }
            .application-details { background-color: white; padding: 20px; border-radius: 5px; margin: 20px 0; }
            .footer { text-align: center; margin-top: 30px; color: #666; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="success-icon">✓</div>
                <h1>Application Received Successfully!</h1>
                <p>Thank you for applying for our Fix and Flip Loan</p>
            </div>
            
            <div class="content">
                <div class="application-details">
                    <h3>Application Details:</h3>
                    <p><strong>Application ID:</strong> ${data.applicationId}</p>
                    <p><strong>Company:</strong> ${companyName}</p>
                    <p><strong>Submitted:</strong> ${new Date(data.submittedAt).toLocaleString()}</p>
                    <p><strong>Status:</strong> Under Review</p>
                </div>
                
                <h3>What happens next?</h3>
                <ul>
                    <li>Our team will review your application within 2-3 business days</li>
                    <li>We may contact you for additional information if needed</li>
                    <li>You will receive an email update on your application status</li>
                    <li>If approved, we will schedule a call to discuss terms</li>
                </ul>
                
                <p><strong>Need help?</strong> Contact us at support@eximtradefinance.com or call +1-800-XXX-XXXX</p>
            </div>
            
            <div class="footer">
                <p>© 2024 EXIM Trade Finance. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
  `
}

// Mock email sending function
async function sendEmail(to: string, subject: string, html: string) {
  console.log("📧 Sending email to:", to)
  console.log("📧 Subject:", subject)
  console.log("📧 HTML content length:", html.length)

  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  return { success: true, messageId: `msg_${Date.now()}` }
}

export async function POST(request: NextRequest) {
  console.log("🚀 API Route called: /api/submit-application")

  try {
    // Parse request body
    let data
    try {
      data = await request.json()
      console.log("📝 Received data:", JSON.stringify(data, null, 2))
    } catch (parseError) {
      console.error("❌ JSON Parse Error:", parseError)
      return NextResponse.json(
        {
          success: false,
          message: "Invalid JSON in request body",
          error: "JSON_PARSE_ERROR",
        },
        { status: 400 },
      )
    }

    // Validate required fields
    if (!data.contact?.[0]?.email) {
      console.error("❌ Validation Error: Email is required")
      return NextResponse.json(
        {
          success: false,
          message: "Email is required in contact information",
          error: "VALIDATION_ERROR",
        },
        { status: 400 },
      )
    }

    // Generate application ID if not provided
    if (!data.applicationId) {
      data.applicationId = `FFL-${Date.now()}`
    }

    // Add timestamp if not provided
    if (!data.submittedAt) {
      data.submittedAt = new Date().toISOString()
    }

    console.log("✅ Application ID:", data.applicationId)
    console.log("✅ Submitted at:", data.submittedAt)

    // Send email to admin
    const adminEmail = "admin@eximtradefinance.com"
    const adminEmailHtml = createAdminEmailTemplate(data)

    try {
      const adminEmailResult = await sendEmail(
        adminEmail,
        `New Loan Application - ${data.applicationId}`,
        adminEmailHtml,
      )
      console.log("✅ Admin notification email sent:", adminEmailResult)
    } catch (emailError) {
      console.error("⚠️ Failed to send admin email:", emailError)
      // Don't fail the entire request if email fails
    }

    // Send confirmation email to user
    const userEmail = data.contact[0].email
    const userEmailHtml = createUserEmailTemplate(data)

    try {
      const userEmailResult = await sendEmail(userEmail, "Your Loan Application Has Been Received", userEmailHtml)
      console.log("✅ User confirmation email sent:", userEmailResult)
    } catch (emailError) {
      console.error("⚠️ Failed to send user email:", emailError)
      // Don't fail the entire request if email fails
    }

    // Prepare success response
    const response = {
      success: true,
      message: "Application submitted successfully",
      applicationId: data.applicationId,
      status: "Under Review",
      submittedAt: data.submittedAt,
      timestamp: new Date().toISOString(),
    }

    console.log("✅ Sending success response:", response)

    return NextResponse.json(response, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    })
  } catch (error) {
    console.error("❌ Unexpected error in API route:", error)

    const errorResponse = {
      success: false,
      message: "Internal server error occurred while processing your application",
      error: error instanceof Error ? error.message : "Unknown error",
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(errorResponse, {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    })
  }
}

// Handle GET requests
export async function GET() {
  console.log("ℹ️ GET request to /api/submit-application")
  return NextResponse.json(
    {
      message: "This endpoint only accepts POST requests",
      method: "POST",
      endpoint: "/api/submit-application",
    },
    { status: 405 },
  )
}

// Handle other methods
export async function PUT() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 })
}

export async function DELETE() {
  return NextResponse.json({ message: "Method not allowed" }, { status: 405 })
}
