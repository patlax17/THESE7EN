"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Events", href: "/events" },
    { label: "Living Room", href: "/living-room-series" },
    { label: "Private Events", href: "/private-events" },
    { label: "Gallery", href: "/gallery" },
    { label: "Visit", href: "/visit" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-se7en-black/95 backdrop-blur-md border-b border-white/5"
                    : "bg-transparent"
                    }`}
                style={{ height: "var(--nav-height)" }}
            >
                <nav className="max-w-8xl mx-auto px-6 lg:px-12 h-full flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 group" aria-label="The Se7en — Home">
                        <Image
                            src="/brand/logo.svg"
                            alt="The Se7en"
                            width={120}
                            height={40}
                            className={`transition-all duration-500 invert ${scrolled ? "opacity-100" : "opacity-90"
                                } group-hover:opacity-100`}
                            priority
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link key={link.href} href={link.href} className="nav-link group">
                                {link.label}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-se7en-amber transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* CTA + Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/private-events"
                            className="hidden lg:inline-flex btn-outline text-sm py-2.5 px-5"
                        >
                            Inquire
                        </Link>
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="lg:hidden text-se7en-offwhite p-2"
                            aria-label="Open menu"
                        >
                            <Menu size={22} strokeWidth={1.5} />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Drawer */}
            <div
                className={`fixed inset-0 z-[100] lg:hidden transition-all duration-500 ${mobileOpen ? "visible opacity-100" : "invisible opacity-0"
                    }`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-se7en-black/80 backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />

                {/* Drawer */}
                <div
                    className={`absolute right-0 top-0 h-full w-[min(340px,100vw)] bg-se7en-charcoal border-l border-white/10 flex flex-col transition-transform duration-500 ${mobileOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                >
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
                        <Image
                            src="/brand/logo.svg"
                            alt="The Se7en"
                            width={100}
                            height={32}
                            className="invert"
                        />
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="text-se7en-offwhite/60 hover:text-se7en-offwhite p-1"
                            aria-label="Close menu"
                        >
                            <X size={20} strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Drawer Links */}
                    <nav className="flex flex-col gap-1 px-6 py-8">
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-4 py-4 text-base font-serif text-se7en-offwhite border-b border-white/5 hover:text-se7en-amber transition-colors duration-200"
                                style={{ animationDelay: `${i * 60}ms` }}
                            >
                                <span className="text-se7en-amber/50 text-xs font-sans">0{i + 1}</span>
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Drawer Footer */}
                    <div className="mt-auto px-6 pb-8 space-y-4">
                        <Link
                            href="/private-events"
                            onClick={() => setMobileOpen(false)}
                            className="btn-primary w-full justify-center"
                        >
                            Plan Your Event
                        </Link>
                        <Link
                            href="/contact"
                            onClick={() => setMobileOpen(false)}
                            className="btn-ghost w-full justify-center text-center"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
