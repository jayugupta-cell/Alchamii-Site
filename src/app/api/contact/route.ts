
import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

type ContactFormData = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  enquiry?: unknown;
  captchaToken?: unknown;
  website?: unknown;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

export async function POST(request: Request) {
  try {
    // Check environment variables
    const {
      TURNSTILE_SECRET_KEY,
      RESEND_API_KEY,
      CONTACT_TO_EMAIL,
      CONTACT_FROM_EMAIL,
    } = process.env;

    if (
      !TURNSTILE_SECRET_KEY ||
      !RESEND_API_KEY ||
      !CONTACT_TO_EMAIL ||
      !CONTACT_FROM_EMAIL
    ) {
      console.error("Contact API environment variables are missing.");

      return NextResponse.json(
        { message: "Server configuration error." },
        { status: 500 }
      );
    }

    // Read request body
    const body = (await request.json()) as ContactFormData;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const company =
      typeof body.company === "string" ? body.company.trim() : "";
    const enquiry =
      typeof body.enquiry === "string" ? body.enquiry.trim() : "";
    const captchaToken =
      typeof body.captchaToken === "string" ? body.captchaToken : "";
    const website =
      typeof body.website === "string" ? body.website.trim() : "";

    // Honeypot spam protection
    if (website) {
      return NextResponse.json({
        success: true,
        message: "Enquiry received.",
      });
    }

    // Server-side form validation
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validPhone = /^[0-9+() -]{7,20}$/.test(phone);

    if (
      name.length < 2 ||
      name.length > 80 ||
      !validEmail ||
      email.length > 254 ||
      phone.length > 20 ||
      (phone.length > 0 && !validPhone) ||
      company.length > 120 ||
      enquiry.length < 10 ||
      enquiry.length > 3000
    ) {
      return NextResponse.json(
        { message: "Please check your form details and try again." },
        { status: 400 }
      );
    }

    if (!captchaToken) {
      return NextResponse.json(
        { message: "Please complete the security verification." },
        { status: 400 }
      );
    }

    // Verify Cloudflare Turnstile token
    const captchaBody = new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: captchaToken,
    });

    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim();

    if (clientIp) {
      captchaBody.append("remoteip", clientIp);
    }

    const captchaResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: captchaBody,
        cache: "no-store",
      }
    );

    if (!captchaResponse.ok) {
      throw new Error("Cloudflare verification request failed.");
    }

    const captchaResult = await captchaResponse.json();

    if (
      !captchaResult.success ||
      captchaResult.action !== "contact"
    ) {
      return NextResponse.json(
        {
          message:
            "Security verification failed. Please refresh the CAPTCHA and try again.",
        },
        { status: 403 }
      );
    }

    // Prepare safe email content
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeCompany = escapeHtml(company || "Not provided");
    const safeEnquiry = escapeHtml(enquiry).replace(/\n/g, "<br />");

    // Send email through Resend
    const resend = new Resend(RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      replyTo: email,
      subject: `New Website Enquiry from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; color: #172E50;">

          <h2>New Website Enquiry</h2>

          <p>You have received a new enquiry through your website.</p>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Name</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${safeName}</td>
            </tr>

            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Email</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${safeEmail}</td>
            </tr>

            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Phone</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${safePhone}</td>
            </tr>

            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Company</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${safeCompany}</td>
            </tr>
          </table>

          <h3 style="margin-top: 24px;">Enquiry</h3>

          <p style="line-height: 1.7;">${safeEnquiry}</p>

          <hr style="border: 0; border-top: 1px solid #ddd; margin-top: 30px;" />

          <p style="font-size: 12px; color: #788597;">
            Submitted through the Alchamii website contact form.
          </p>

        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { message: "Unable to send your enquiry. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been sent successfully.",
      id: data?.id,
    });
  } catch (error) {
    console.error("Contact API error:", error);

    return NextResponse.json(
      {
        message:
          "Something went wrong while sending your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
