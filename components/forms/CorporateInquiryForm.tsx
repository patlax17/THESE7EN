"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

type FormData = {
    name: string;
    organization: string;
    email: string;
    phone?: string;
    eventType: string;
    eventDate: string;
    guestCount: string;
    budgetRange: string;
    notes: string;
};

const eventTypes = [
    "Fashion — NYFW Afterparty",
    "Fashion — Runway / Presentation",
    "Brand Activation",
    "Corporate — Mixer / Networking",
    "Corporate — Product Launch",
    "College Organization",
    "Cultural Institution / Museum Collab",
    "Listening Session",
    "Creative Industry Event",
    "Other / Not Listed",
];

const budgetRanges = [
    "Under $2,000",
    "$2,000 – $5,000",
    "$5,000 – $10,000",
    "$10,000 – $25,000",
    "$25,000+",
    "Let's discuss",
];

export default function CorporateInquiryForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        setStatus("loading");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: "private-event", ...data }),
            });
            if (res.ok) {
                setStatus("success");
                reset();
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
                <CheckCircle size={40} strokeWidth={1} className="text-se7en-amber" />
                <h3 className="font-serif text-2xl text-se7en-offwhite">Inquiry Received</h3>
                <p className="text-white/50 font-sans text-sm max-w-sm">
                    Thank you for reaching out. The Se7en events team will respond within 48 hours.
                </p>
                <button onClick={() => setStatus("idle")} className="btn-ghost text-sm mt-2">
                    Send another inquiry
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="corp-name" className="label-dark">Your Name *</label>
                    <input id="corp-name" type="text" className="input-dark" placeholder="Full name"
                        {...register("name", { required: "Name required" })} />
                    {errors.name && <p className="text-red-400 text-xs mt-1 font-sans">{errors.name.message}</p>}
                </div>
                <div>
                    <label htmlFor="corp-org" className="label-dark">Organization / Brand *</label>
                    <input id="corp-org" type="text" className="input-dark" placeholder="Company or organization name"
                        {...register("organization", { required: "Organization required" })} />
                    {errors.organization && <p className="text-red-400 text-xs mt-1 font-sans">{errors.organization.message}</p>}
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="corp-email" className="label-dark">Email *</label>
                    <input id="corp-email" type="email" className="input-dark" placeholder="your@company.com"
                        {...register("email", { required: "Email required" })} />
                    {errors.email && <p className="text-red-400 text-xs mt-1 font-sans">{errors.email.message}</p>}
                </div>
                <div>
                    <label htmlFor="corp-phone" className="label-dark">Phone</label>
                    <input id="corp-phone" type="tel" className="input-dark" placeholder="+1 (000) 000-0000"
                        {...register("phone")} />
                </div>
            </div>

            <div>
                <label htmlFor="corp-type" className="label-dark">Event Type *</label>
                <select id="corp-type" className="input-dark bg-se7en-charcoal"
                    {...register("eventType", { required: "Please select an event type" })}>
                    <option value="">Select event type</option>
                    {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.eventType && <p className="text-red-400 text-xs mt-1 font-sans">{errors.eventType.message}</p>}
            </div>

            <div className="grid md:grid-cols-3 gap-5">
                <div>
                    <label htmlFor="corp-date" className="label-dark">Event Date *</label>
                    <input id="corp-date" type="date" className="input-dark"
                        {...register("eventDate", { required: "Date required" })} />
                    {errors.eventDate && <p className="text-red-400 text-xs mt-1 font-sans">{errors.eventDate.message}</p>}
                </div>
                <div>
                    <label htmlFor="corp-guests" className="label-dark">Guest Count *</label>
                    <input id="corp-guests" type="text" className="input-dark" placeholder="~80 guests"
                        {...register("guestCount", { required: "Required" })} />
                    {errors.guestCount && <p className="text-red-400 text-xs mt-1 font-sans">{errors.guestCount.message}</p>}
                </div>
                <div>
                    <label htmlFor="corp-budget" className="label-dark">Budget Range *</label>
                    <select id="corp-budget" className="input-dark bg-se7en-charcoal"
                        {...register("budgetRange", { required: "Required" })}>
                        <option value="">Select range</option>
                        {budgetRanges.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                    {errors.budgetRange && <p className="text-red-400 text-xs mt-1 font-sans">{errors.budgetRange.message}</p>}
                </div>
            </div>

            <div>
                <label htmlFor="corp-notes" className="label-dark">Additional Notes</label>
                <textarea id="corp-notes" rows={4} className="input-dark resize-none"
                    placeholder="Tell us about your vision — vibe, requirements, special requests..."
                    {...register("notes")} />
            </div>

            {status === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-sm font-sans">
                    <AlertCircle size={14} strokeWidth={1.5} />
                    Something went wrong. Email us directly at se7enbkevents@gmail.com
                </div>
            )}

            <button type="submit" disabled={status === "loading"}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
                {status === "loading" ? "Sending..." : (<>Send Inquiry <Send size={14} strokeWidth={1.5} /></>)}
            </button>
        </form>
    );
}
