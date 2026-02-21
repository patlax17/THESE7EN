import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, instagram, discipline, bio, links, preferredDate } = body;

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_FROM,
                pass: process.env.EMAIL_PASSWORD,
            },
        });

        const html = `
      <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; background: #0B0B0B; color: #F5F2ED; padding: 40px;">
        <h1 style="color: #C8922E; font-size: 24px; margin-bottom: 8px;">New Performer Submission</h1>
        <p style="color: #8C6B3C; font-size: 12px; text-transform: uppercase; letter-spacing: 0.2em; margin-bottom: 32px;">The Living Room Series · The Se7en BK</p>
        <table style="width: 100%; border-collapse: collapse;">
          ${[
                ["Name", name],
                ["Email", email],
                ["Instagram", instagram || "—"],
                ["Discipline", discipline],
                ["Preferred Date", preferredDate || "Flexible"],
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
        <div style="margin-top: 24px;">
          <p style="color: #8C6B3C; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em;">Bio / Statement</p>
          <p style="color: #F5F2ED; font-size: 14px; line-height: 1.6;">${bio}</p>
        </div>
        ${links ? `<div style="margin-top: 16px;"><p style="color: #8C6B3C; font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em;">Links</p><p style="color: #C8922E; font-size: 14px;">${links}</p></div>` : ""}
        <p style="margin-top: 32px; color: #8C6B3C; font-size: 11px;">Submitted via se7enbk.com/living-room-series</p>
      </div>
    `;

        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: "se7enbkevents@gmail.com",
            replyTo: email,
            subject: `🎤 Performer Submission — ${discipline} | ${name}`,
            html,
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Performer submission error:", error);
        return NextResponse.json({ success: false, error: "Failed to send" }, { status: 500 });
    }
}
