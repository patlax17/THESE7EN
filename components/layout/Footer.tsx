"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Instagram, Mail, MapPin } from "lucide-react";

const footerLinks = {
    explore: [
        { label: "Events", href: "/events" },
        { label: "The Living Room Series", href: "/living-room-series" },
        { label: "Private Events", href: "/private-events" },
        { label: "Gallery", href: "/gallery" },
        { label: "Visit", href: "/visit" },
    ],
    connect: [
        { label: "Contact", href: "/contact" },
        { label: "Press & Collabs", href: "/contact#press" },
        { label: "Performer Submissions", href: "/living-room-series#submit" },
        { label: "Corporate Inquiries", href: "/private-events#inquire" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-se7en-black border-t border-white/5">
            {/* Newsletter Strip */}
            <div className="border-b border-white/5 py-12">
                <div className="max-w-8xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <p className="section-tag">Stay In The Loop</p>
                        <h3 className="font-serif text-2xl text-se7en-offwhite">
                            Get on the insider list
                        </h3>
                        <p className="text-white/40 text-sm font-sans mt-1">
                            Events, drops, and cultural programming — curated, never spammed.
                        </p>
                    </div>
                    <form
                        id="footer-newsletter"
                        className="flex w-full md:w-auto gap-0 min-w-[320px]"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="input-dark flex-1 text-sm"
                            aria-label="Email address for newsletter"
                        />
                        <button
                            type="submit"
                            className="btn-primary whitespace-nowrap text-xs"
                        >
                            Join
                        </button>
                    </form>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-8xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {/* Brand */}
                <div className="lg:col-span-1">
                    <Image
                        src="/brand/logo.svg"
                        alt="The Se7en"
                        width={120}
                        height={40}
                        className="invert mb-6"
                    />
                    <p className="text-white/40 text-sm font-sans leading-relaxed max-w-[240px]">
                        Brooklyn&apos;s cultural living room — where fashion, sound, and Black creative excellence convene in intimate ceremony.
                    </p>
                    <div className="flex items-center gap-4 mt-6">
                        <a
                            href="https://www.instagram.com/se7en.bk/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/40 hover:text-se7en-amber transition-colors duration-200"
                            aria-label="Se7en BK on Instagram"
                        >
                            <Instagram size={18} strokeWidth={1.5} />
                        </a>
                        <a
                            href="https://www.instagram.com/livingroomseriesny/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/40 hover:text-se7en-amber transition-colors duration-200"
                            aria-label="Living Room Series on Instagram"
                        >
                            <Instagram size={18} strokeWidth={1.5} />
                        </a>
                        <a
                            href="mailto:se7enbkevents@gmail.com"
                            className="text-white/40 hover:text-se7en-amber transition-colors duration-200"
                            aria-label="Email The Se7en"
                        >
                            <Mail size={18} strokeWidth={1.5} />
                        </a>
                    </div>
                </div>

                {/* Explore */}
                <div>
                    <p className="section-tag">Explore</p>
                    <ul className="space-y-3">
                        {footerLinks.explore.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-white/50 hover:text-se7en-amber text-sm font-sans transition-colors duration-200"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Connect */}
                <div>
                    <p className="section-tag">Connect</p>
                    <ul className="space-y-3">
                        {footerLinks.connect.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-white/50 hover:text-se7en-amber text-sm font-sans transition-colors duration-200"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Visit */}
                <div>
                    <p className="section-tag">Visit</p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <MapPin size={16} strokeWidth={1.5} className="text-se7en-amber mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-se7en-offwhite text-sm font-sans">677 Washington Ave</p>
                                <p className="text-white/50 text-sm font-sans">Brooklyn, NY 11238</p>
                            </div>
                        </div>
                        <div>
                            <p className="text-label-sm text-white/30 mb-2">Hours</p>
                            <div className="space-y-1 text-sm font-sans text-white/50">
                                <p>Tue – Thu &nbsp;&middot;&nbsp; 4pm – 12am</p>
                                <p>Fri – Sat &nbsp;&middot;&nbsp; 4pm – 2am</p>
                                <p>Sun &nbsp;&middot;&nbsp; 4pm – 1am</p>
                                <p className="text-white/25">Closed Monday</p>
                            </div>
                        </div>
                        <a
                            href="mailto:se7enbkevents@gmail.com"
                            className="text-se7en-amber text-sm font-sans hover:underline underline-offset-4"
                        >
                            se7enbkevents@gmail.com
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5 py-6">
                <div className="max-w-8xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-white/25 text-xs font-sans">
                        © {new Date().getFullYear()} The Se7en BK. All rights reserved.
                    </p>
                    <p className="text-white/20 text-xs font-sans">
                        677 Washington Ave, Brooklyn, NY 11238
                    </p>
                </div>
            </div>
        </footer>
    );
}
