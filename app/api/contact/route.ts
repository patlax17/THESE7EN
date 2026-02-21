import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const {
            type = "general",
            name,
            organization,
            email,
            phone,
            eventType,
            eventDate,
            guestCount,
            budgetRange,
            notes,
            message,
        } = body;

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_FROM,
                pass: process.env.EMAIL_PASSWORD,
            },
        });

        const subject =
            type === "private-event"
                ? `🎪 Private Event Inquiry — ${eventType ?? "General"} | ${name}`
                : `📬 Contact Form Submission | ${name}`;

        const html =
            type === "private-event"
                ? `
          <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0B0B0B; color: #F5F2ED; padding: 40px;">
            <h1 style="color: #C8922E; font-size: 24px; margin-bottom: 8px;">Private Event Inquiry</h1>
            <p style="color: #8C6B3C; font-size: 12px; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 32px;">The Se7en BK</p>
            <table style="width: 100%; border-collapse: collapse;">
              ${[
                    ["Name", name],
                    ["Organization", organization],
                    ["Email", email],
                    ["Phone", phone || "—"],
                    ["Event Type", eventType],
                    ["Event Date", eventDate],
                    ["Guest Count", guestCount],
                    ["Budget Range", budgetRange],
                ]
                    .map(
                        ([label, value]) => `
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #1A1A1A; color: #8C6B3C; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; width: 140px;">${label}</td>
                  <td style="padding: 10px 0; border-bottom: 1px solid #1A1A1A; color: #F5F2ED; font-size: 14px;">${value}</td>
                </tr>`
                    )
                    .join("")}
            </table>
            ${notes ? `<div style="margin-top: 24px;"><p style="color: #8C6B3C; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em;">Notes</p><p style="color: #F5F2ED; font-size: 14px; line-height: 1.6;">${notes}</p></div>` : ""}
            <p style="margin-top: 32px; color: #8C6B3C; font-size: 11px;">Submitted via se7enbk.com</p>
          </div>
        `
                : `
          <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0B0B0B; color: #F5F2ED; padding: 40px;">
            <h1 style="color: #C8922E; font-size: 24px; margin-bottom: 8px;">New Contact Message</h1>
            <p style="color: #8C6B3C; font-size: 12px; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 32px;">The Se7en BK</p>
            <p style="color: #8C6B3C; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em;">From</p>
            <p style="color: #F5F2ED; font-size: 14px;">${name} — <a href="mailto:${email}" style="color: #C8922E;">${email}</a></p>
            <p style="margin-top: 24px; color: #8C6B3C; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em;">Message</p>
            <p style="color: #F5F2ED; font-size: 14px; line-height: 1.6;">${message}</p>
          </div>
        `;

        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: "se7enbkevents@gmail.com",
            replyTo: email,
            subject,
            html,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Email send error:", error);
        return NextResponse.json({ success: false, error: "Failed to send" }, { status: 500 });
    }
}
