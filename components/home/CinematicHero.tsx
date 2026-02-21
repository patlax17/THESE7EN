"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function CinematicHero() {
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = textRef.current;
        if (!el) return;
        el.style.opacity = "0";
        el.style.transform = "translateY(32px)";
        const timer = setTimeout(() => {
            el.style.transition = "opacity 1.2s cubic-bezier(0.16,1,0.3,1), transform 1.2s cubic-bezier(0.16,1,0.3,1)";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-end overflow-hidden"
            aria-label="Hero section"
        >
            {/* Background Image */}
            <Image
                src="/images/hero-bg.jpg"
                alt="The Se7en interior — moody Brooklyn creative venue"
                fill
                priority
                quality={90}
                className="object-cover object-center"
                sizes="100vw"
            />

            {/* Cinematic Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-se7en-black/30 via-se7en-black/50 to-se7en-black/95 z-10" />

            {/* Vertical accent line (left) */}
            <div className="absolute left-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-se7en-amber/40 to-transparent z-20 hidden lg:block" />

            {/* Content */}
            <div className="relative z-20 max-w-8xl mx-auto px-6 lg:px-12 pb-20 pt-40 w-full">
                <div ref={textRef}>
                    {/* Location tag */}
                    <p className="section-tag flex items-center gap-3 mb-8">
                        <span className="w-8 h-px bg-se7en-amber" />
                        677 Washington Ave · Brooklyn, NY
                    </p>

                    {/* Main headline */}
                    <h1 className="font-serif text-display-xl text-se7en-offwhite max-w-4xl mb-6">
                        Brooklyn&apos;s{" "}
                        <em className="text-se7en-amber not-italic">cultural</em>
                        <br />
                        living room.
                    </h1>

                    {/* Positioning statement */}
                    <p className="text-white/60 font-sans text-base lg:text-lg max-w-xl leading-relaxed mb-10">
                        Where fashion, sound, and Black creative excellence convene
                        in intimate ceremony — every night of the week.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-4">
                        <Link href="/events" className="btn-primary">
                            View This Week&apos;s Events
                        </Link>
                        <Link href="/living-room-series" className="btn-outline">
                            The Living Room Series
                        </Link>
                    </div>

                    {/* Every Wednesday tag */}
                    <div className="mt-8 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-se7en-amber animate-pulse-slow" />
                        <p className="text-white/40 text-sm font-sans">
                            Every Wednesday — The Living Room Series · Live Performance + Open Mic
                        </p>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 text-white/30">
                    <p className="text-label-sm rotate-90 origin-center translate-y-0 tracking-widest">SCROLL</p>
                    <ArrowDown size={14} strokeWidth={1} className="animate-bounce" />
                </div>
            </div>
        </section>
    );
}
