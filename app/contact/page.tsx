import Link from "next/link";
import { Mail, Instagram, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            {/* Header */}
            <div className="py-16 lg:py-20 border-b border-white/5">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag">Get In Touch</p>
                    <h1 className="font-serif text-display-lg text-se7en-offwhite">Contact</h1>
                </div>
            </div>

            <div className="max-w-8xl mx-auto px-6 lg:px-12 py-16">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Contact Info */}
                    <div className="space-y-10">
                        <div>
                            <p className="text-white/60 font-sans text-base leading-relaxed max-w-lg">
                                Whether you&apos;re planning an event, pitching a collaboration, inquiring about The Living Room Series, or just want to say hello — we&apos;re here.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-6 border border-white/5 bg-se7en-charcoal">
                                <Mail size={20} strokeWidth={1.5} className="text-se7en-amber flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-label-sm text-white/40 mb-1">General Inquiries</p>
                                    <a href="mailto:se7enbkevents@gmail.com" className="text-se7en-offwhite font-sans text-sm hover:text-se7en-amber transition-colors duration-200">
                                        se7enbkevents@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 border border-white/5 bg-se7en-charcoal">
                                <Instagram size={20} strokeWidth={1.5} className="text-se7en-amber flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-label-sm text-white/40 mb-1">Instagram</p>
                                    <div className="space-y-1">
                                        <a href="https://www.instagram.com/se7en.bk/" target="_blank" rel="noopener noreferrer" className="block text-se7en-offwhite font-sans text-sm hover:text-se7en-amber transition-colors duration-200">
                                            @se7en.bk — Venue
                                        </a>
                                        <a href="https://www.instagram.com/livingroomseriesny/" target="_blank" rel="noopener noreferrer" className="block text-se7en-offwhite font-sans text-sm hover:text-se7en-amber transition-colors duration-200">
                                            @livingroomseriesny — Living Room Series
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 border border-white/5 bg-se7en-charcoal">
                                <MapPin size={20} strokeWidth={1.5} className="text-se7en-amber flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-label-sm text-white/40 mb-1">Address</p>
                                    <p className="text-se7en-offwhite font-sans text-sm">677 Washington Ave</p>
                                    <p className="text-white/50 font-sans text-sm">Brooklyn, NY 11238</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick links */}
                        <div>
                            <p className="section-tag">Quick Links</p>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: "Plan a Private Event", href: "/private-events" },
                                    { label: "Submit to Perform", href: "/living-room-series#submit" },
                                    { label: "View Events", href: "/events" },
                                    { label: "Plan Your Visit", href: "/visit" },
                                ].map((link) => (
                                    <Link key={link.href} href={link.href} className="p-4 border border-white/5 bg-se7en-charcoal hover:border-se7en-amber/30 transition-colors duration-200">
                                        <p className="text-se7en-offwhite font-sans text-sm">{link.label}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Press & Collabs */}
                    <div id="press" className="space-y-8">
                        <div>
                            <p className="section-tag">Press & Collabs</p>
                            <h2 className="font-serif text-2xl text-se7en-offwhite mb-4">
                                Work With Us
                            </h2>
                            <p className="text-white/50 font-sans text-sm leading-relaxed mb-6">
                                We partner with cultural institutions, fashion brands, media outlets, and creative organizations that align with our values — artistic integrity, cultural celebration, and community.
                            </p>
                            <div className="space-y-3">
                                {[
                                    "Editorial & Press Coverage",
                                    "Brand Partnerships",
                                    "Cultural Institution Collabs",
                                    "Artist Residencies",
                                    "Sponsorships",
                                    "Content Creator Partnerships",
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <span className="w-1 h-1 rounded-full bg-se7en-amber" />
                                        <p className="text-white/60 text-sm font-sans">{item}</p>
                                    </div>
                                ))}
                            </div>
                            <a href="mailto:se7enbkevents@gmail.com?subject=Press%20%2F%20Collab%20Inquiry" className="btn-outline mt-6 inline-flex">
                                Reach Out for Collabs
                            </a>
                        </div>

                        {/* Response time */}
                        <div className="p-6 border border-se7en-amber/20 bg-se7en-amber/5">
                            <p className="text-se7en-amber text-sm font-sans uppercase tracking-widest mb-2">Response Time</p>
                            <p className="text-se7en-offwhite font-sans text-sm">
                                We respond to all inquiries within <strong>48 business hours</strong>. For time-sensitive event inquiries, please note your date in the subject line.
                            </p>
                        </div>

                        {/* Placeholder press logos */}
                        <div>
                            <p className="text-label-sm text-white/30 mb-4 uppercase tracking-widest">As Seen In</p>
                            <div className="grid grid-cols-3 gap-4">
                                {["Essence", "Vogue BW", "Complex", "The Cut", "Hypebeast", "Afropunk"].map((outlet) => (
                                    <div key={outlet} className="flex items-center justify-center h-12 border border-white/5 bg-se7en-charcoal">
                                        <p className="text-white/20 text-xs font-sans uppercase tracking-widest">{outlet}</p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-white/20 text-xs font-sans mt-2 italic">* Placeholder — replace with actual press logos</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
