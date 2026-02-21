import CinematicHero from "@/components/home/CinematicHero";
import NextUpStrip from "@/components/home/NextUpStrip";
import WeeklyScheduleGrid from "@/components/home/WeeklyScheduleGrid";
import LivingRoomHighlight from "@/components/home/LivingRoomHighlight";
import CollabStrip from "@/components/home/CollabStrip";
import EventCard from "@/components/events/EventCard";
import eventsData from "@/content/events.json";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
    const featuredEvents = eventsData.filter((e) => e.featured).slice(0, 2);
    const upcomingEvents = eventsData.slice(0, 3);

    return (
        <>
            {/* 1. Cinematic Hero */}
            <CinematicHero />

            {/* 2. Next Up Strip */}
            <NextUpStrip />

            {/* 3. Featured Events */}
            <section className="py-20 lg:py-28 bg-se7en-black">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <p className="section-tag">This Week at Se7en</p>
                            <h2 className="font-serif text-display-md text-se7en-offwhite">
                                Featured Events
                            </h2>
                        </div>
                        <Link href="/events" className="hidden md:flex items-center gap-2 btn-ghost text-sm">
                            All Events <ArrowRight size={14} strokeWidth={1.5} />
                        </Link>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        {featuredEvents.map((event) => (
                            <EventCard key={event.id} event={event} variant="featured" />
                        ))}
                    </div>

                    {/* Compact list */}
                    <div className="border-t border-white/5 pt-6">
                        {upcomingEvents.map((event) => (
                            <EventCard key={event.id} event={event} variant="compact" />
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Weekly Grid */}
            <WeeklyScheduleGrid />

            {/* 5. Living Room Highlight */}
            <LivingRoomHighlight />

            {/* 6. Collab Strip */}
            <CollabStrip />

            {/* 7. Private Events CTA */}
            <section className="py-20 lg:py-28 bg-se7en-charcoal">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <p className="section-tag">Host With Us</p>
                            <h2 className="font-serif text-display-md text-se7en-offwhite mb-6">
                                Make it{" "}
                                <em className="text-se7en-amber">extraordinary</em>
                            </h2>
                            <p className="text-white/60 font-sans text-base leading-relaxed mb-8 max-w-lg">
                                From NYFW afterparties to brand activations, museum collaborations to college organization events — The Se7en is Brooklyn&apos;s most culturally sophisticated private event canvas.
                            </p>
                            <div className="grid grid-cols-2 gap-3 mb-8">
                                {[
                                    "Brand Activations",
                                    "NYFW Afterparties",
                                    "Museum Collabs",
                                    "College Organizations",
                                    "Creative Mixers",
                                    "Listening Sessions",
                                ].map((t) => (
                                    <div key={t} className="flex items-center gap-2">
                                        <span className="w-1 h-1 rounded-full bg-se7en-amber" />
                                        <p className="text-white/50 text-sm font-sans">{t}</p>
                                    </div>
                                ))}
                            </div>
                            <Link href="/private-events" className="btn-primary">
                                Inquire About Your Event
                                <ArrowRight size={15} strokeWidth={1.5} />
                            </Link>
                        </div>
                        <div className="relative aspect-square max-w-md mx-auto lg:ml-auto overflow-hidden">
                            <Image
                                src="/images/gallery-1.jpg"
                                alt="Private event at The Se7en"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 80vw, 40vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-se7en-black/40 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Gallery Preview */}
            <section className="py-20 lg:py-28 bg-se7en-black">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <p className="section-tag">The Vibe</p>
                            <h2 className="font-serif text-display-md text-se7en-offwhite">Gallery</h2>
                        </div>
                        <Link href="/gallery" className="hidden md:flex items-center gap-2 btn-ghost text-sm">
                            Full Gallery <ArrowRight size={14} strokeWidth={1.5} />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {[
                            { src: "/images/hero-bg.jpg", alt: "The Se7en interior" },
                            { src: "/images/gallery-1.jpg", alt: "Creative crowd at Se7en" },
                            { src: "/images/gallery-3.jpg", alt: "DJ at The Se7en" },
                        ].map((img) => (
                            <div key={img.src} className="relative aspect-square overflow-hidden group">
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-se7en-black/30 group-hover:bg-se7en-black/10 transition-colors duration-300" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9. Final CTA */}
            <section className="py-24 bg-se7en-charcoal text-center border-t border-white/5">
                <div className="max-w-2xl mx-auto px-6">
                    <p className="section-tag">677 Washington Ave · Brooklyn</p>
                    <h2 className="font-serif text-display-md text-se7en-offwhite mb-4">
                        Come as you are.
                        <br />
                        <em className="text-se7en-amber">Leave elevated.</em>
                    </h2>
                    <p className="text-white/50 font-sans text-base mb-10">
                        Open Tuesday through Sunday, 4pm onwards. Wednesday — The Living Room Series, free admission.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/visit" className="btn-primary">
                            Plan Your Visit
                        </Link>
                        <Link href="/events" className="btn-outline">
                            See Events
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
