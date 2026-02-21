"use client";

import Image from "next/image";
import Link from "next/link";
import PerformerSubmissionForm from "@/components/forms/PerformerSubmissionForm";
import { ArrowRight } from "lucide-react";

const featuredArtists = [
    {
        name: "Collective Voices",
        discipline: "Spoken Word",
        bio: "A Brooklyn-based collective blending spoken word with live instrumentation.",
        image: "/images/living-room-hero.jpg",
    },
    {
        name: "Ade & The Band",
        discipline: "Live Music",
        bio: "Pan-African sound fusing Afrobeats, jazz, and contemporary R&B.",
        image: "/images/gallery-3.jpg",
    },
];

export default function LivingRoomSeriesPage() {
    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            {/* Hero */}
            <div className="relative py-24 lg:py-32 overflow-hidden">
                <Image
                    src="/images/living-room-hero.jpg"
                    alt="The Living Room Series at The Se7en"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-se7en-black/90 via-se7en-black/70 to-se7en-black/40" />
                <div className="relative z-10 max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-se7en-amber animate-pulse-slow" />
                        Every Wednesday
                    </p>
                    <h1 className="font-serif text-display-xl text-se7en-offwhite max-w-2xl mb-4">
                        The Living Room{" "}
                        <em className="text-se7en-amber">Series</em>
                    </h1>
                    <p className="text-white/60 font-sans text-base lg:text-lg max-w-xl leading-relaxed mb-8">
                        Open mic. Live performance. Creative community gathering. Every Wednesday at The Se7en — where Brooklyn&apos;s creative voice finds its home.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href="#rsvp" className="btn-primary">
                            RSVP for Wednesday
                        </a>
                        <a href="#submit" className="btn-outline">
                            Submit to Perform
                        </a>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-6 text-sm font-sans text-white/50">
                        <span>📅 Every Wednesday</span>
                        <span>⏰ 7:00 PM – 11:00 PM</span>
                        <span>🎟 Free Admission</span>
                        <span>📍 677 Washington Ave, Brooklyn</span>
                    </div>
                </div>
            </div>

            {/* What It Is */}
            <section className="py-20 bg-se7en-charcoal">
                <div className="max-w-8xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <p className="section-tag">The Concept</p>
                        <h2 className="font-serif text-display-md text-se7en-offwhite mb-6">
                            Brooklyn&apos;s cultural living room
                        </h2>
                        <p className="text-white/60 font-sans text-base leading-relaxed mb-4">
                            The Living Room Series is a weekly creative gathering where artists, performers, and audiences come together in the intimate space of The Se7en. No pretense. No barriers. Just expression.
                        </p>
                        <p className="text-white/50 font-sans text-sm leading-relaxed mb-8">
                            Musicians share new compositions. Poets deliver fresh work. Visual artists bring installations. And the curious — they come to witness. Every Wednesday delivers something new, someone emerging, a moment worth remembering.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: "Format", value: "Open Mic + Curated Showcase" },
                                { label: "Cadence", value: "Every Wednesday" },
                                { label: "Doors", value: "7:00 PM" },
                                { label: "Admission", value: "Free" },
                                { label: "Capacity", value: "Intimate — arrive early" },
                                { label: "Instagram", value: "@livingroomseriesny" },
                            ].map((item) => (
                                <div key={item.label} className="border-b border-white/5 pb-3">
                                    <p className="text-label-sm text-white/30 mb-1">{item.label}</p>
                                    <p className="text-se7en-offwhite text-sm font-sans">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <Image
                                src="/images/living-room-hero.jpg"
                                alt="Live performance at The Living Room Series"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 90vw, 45vw"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Artists */}
            <section className="py-20 bg-se7en-black">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag mb-2">Artist Spotlight</p>
                    <h2 className="font-serif text-display-md text-se7en-offwhite mb-12">
                        Past Performers
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {featuredArtists.map((artist) => (
                            <div key={artist.name} className="card-dark group overflow-hidden">
                                <div className="relative aspect-[16/9] overflow-hidden">
                                    <Image
                                        src={artist.image}
                                        alt={artist.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-se7en-black/80 to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <span className="category-music">{artist.discipline}</span>
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-serif text-xl text-se7en-offwhite group-hover:text-se7en-amber transition-colors duration-300">
                                        {artist.name}
                                    </h3>
                                    <p className="text-white/50 text-sm font-sans mt-2 leading-relaxed">
                                        {artist.bio}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <a
                            href="https://www.instagram.com/livingroomseriesny/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline"
                        >
                            Follow @livingroomseriesny for spotlights
                            <ArrowRight size={14} strokeWidth={1.5} />
                        </a>
                    </div>
                </div>
            </section>

            {/* RSVP */}
            <section id="rsvp" className="py-20 bg-se7en-charcoal border-t border-white/5">
                <div className="max-w-2xl mx-auto px-6 text-center">
                    <p className="section-tag">This Wednesday</p>
                    <h2 className="font-serif text-display-md text-se7en-offwhite mb-4">
                        Join Us
                    </h2>
                    <p className="text-white/50 font-sans text-base mb-8">
                        Free admission. Arrive by 7 PM to secure a good spot — the space fills up.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://www.instagram.com/se7en.bk/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                        >
                            RSVP via Instagram
                        </a>
                        <a href="mailto:se7enbkevents@gmail.com" className="btn-outline">
                            Contact for Groups
                        </a>
                    </div>
                </div>
            </section>

            {/* Performer Submission */}
            <section id="submit" className="py-20 bg-se7en-black">
                <div className="max-w-3xl mx-auto px-6 lg:px-12">
                    <div className="mb-12">
                        <p className="section-tag">For Artists</p>
                        <h2 className="font-serif text-display-md text-se7en-offwhite mb-4">
                            Submit to Perform
                        </h2>
                        <p className="text-white/50 font-sans text-base leading-relaxed">
                            We accept submissions from musicians, spoken word artists, visual artists, dancers, and interdisciplinary performers. Open to Brooklyn-based and visiting artists alike.
                        </p>
                    </div>
                    <PerformerSubmissionForm />
                </div>
            </section>
        </div>
    );
}
