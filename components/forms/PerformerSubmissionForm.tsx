"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

type FormData = {
    name: string;
    discipline: string;
    bio: string;
    links: string;
    preferredDate: string;
    email: string;
    instagram?: string;
};

const disciplines = [
    "Music — Vocalist",
    "Music — Instrumentalist",
    "Music — Band / Group",
    "Spoken Word / Poetry",
    "Dance",
    "Visual Art / Installation",
    "Comedy / Storytelling",
    "Other",
];

export default function PerformerSubmissionForm() {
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
            const res = await fetch("/api/performer-submission", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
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
                <h3 className="font-serif text-2xl text-se7en-offwhite">Submission Received</h3>
                <p className="text-white/50 font-sans text-sm max-w-sm">
                    Thank you for submitting. The Living Room Series team reviews all submissions and will be in touch if there&apos;s a fit.
                </p>
                <button onClick={() => setStatus("idle")} className="btn-ghost text-sm mt-2">
                    Submit another
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="perf-name" className="label-dark">Full Name *</label>
                    <input
                        id="perf-name"
                        type="text"
                        className="input-dark"
                        placeholder="Your name or stage name"
                        {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1 font-sans">{errors.name.message}</p>}
                </div>
                <div>
                    <label htmlFor="perf-email" className="label-dark">Email *</label>
                    <input
                        id="perf-email"
                        type="email"
                        className="input-dark"
                        placeholder="your@email.com"
                        {...register("email", { required: "Email is required" })}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1 font-sans">{errors.email.message}</p>}
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
                <div>
                    <label htmlFor="perf-discipline" className="label-dark">Discipline *</label>
                    <select
                        id="perf-discipline"
                        className="input-dark bg-se7en-charcoal"
                        {...register("discipline", { required: "Please select a discipline" })}
                    >
                        <option value="">Select discipline</option>
                        {disciplines.map((d) => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                    {errors.discipline && <p className="text-red-400 text-xs mt-1 font-sans">{errors.discipline.message}</p>}
                </div>
                <div>
                    <label htmlFor="perf-instagram" className="label-dark">Instagram Handle</label>
                    <input
                        id="perf-instagram"
                        type="text"
                        className="input-dark"
                        placeholder="@yourhandle"
                        {...register("instagram")}
                    />
                </div>
            </div>

            <div>
                <label htmlFor="perf-bio" className="label-dark">Bio / Artist Statement *</label>
                <textarea
                    id="perf-bio"
                    rows={4}
                    className="input-dark resize-none"
                    placeholder="Tell us about yourself and your art..."
                    {...register("bio", { required: "Bio is required", minLength: { value: 50, message: "Please tell us a bit more (50+ characters)" } })}
                />
                {errors.bio && <p className="text-red-400 text-xs mt-1 font-sans">{errors.bio.message}</p>}
            </div>

            <div>
                <label htmlFor="perf-links" className="label-dark">Work Links (SoundCloud, Spotify, YouTube, etc.)</label>
                <input
                    id="perf-links"
                    type="text"
                    className="input-dark"
                    placeholder="https://soundcloud.com/... or paste multiple links"
                    {...register("links")}
                />
            </div>

            <div>
                <label htmlFor="perf-date" className="label-dark">Preferred Performance Date</label>
                <input
                    id="perf-date"
                    type="date"
                    className="input-dark"
                    {...register("preferredDate")}
                />
                <p className="text-white/30 text-xs font-sans mt-1">Wednesdays only · 7–11 PM</p>
            </div>

            {status === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-sm font-sans">
                    <AlertCircle size={14} strokeWidth={1.5} />
                    Something went wrong. Please try again or email se7enbkevents@gmail.com
                </div>
            )}

            <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {status === "loading" ? (
                    "Submitting..."
                ) : (
                    <>
                        Submit Application
                        <Send size={14} strokeWidth={1.5} />
                    </>
                )}
            </button>
        </form>
    );
}
