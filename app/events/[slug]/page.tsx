import { notFound } from "next/navigation";
import eventsData from "@/content/events.json";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Tag, ArrowLeft, Share2 } from "lucide-react";
import type { Metadata } from "next";

interface Props {
    params: { slug: string };
}

export async function generateStaticParams() {
    return eventsData.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const event = eventsData.find((e) => e.slug === params.slug);
    if (!event) return {};
    return {
        title: event.title,
        description: event.description,
        openGraph: {
            title: `${event.title} | The Se7en BK`,
            description: event.description,
            images: [{ url: event.image, width: 1200, height: 630, alt: event.title }],
        },
    };
}

function formatDate(dateString: string) {
    const date = new Date(dateString + "T00:00:00");
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

const categoryMap: Record<string, string> = {
    fashion: "category-fashion",
    music: "category-music",
    creative: "category-creative",
    corporate: "category-corporate",
    college: "category-college",
};

export default function EventDetailPage({ params }: Props) {
    const event = eventsData.find((e) => e.slug === params.slug);
    if (!event) notFound();

    const eventSchema = {
        "@context": "https://schema.org",
        "@type": "Event",
        name: event.title,
        description: event.description,
        startDate: `${event.date}T${event.time.split("–")[0].trim().replace(" PM", ":00").replace(" AM", ":00")}`,
        location: {
            "@type": "Place",
            name: "The Se7en",
            address: {
                "@type": "PostalAddress",
                streetAddress: "677 Washington Ave",
                addressLocality: "Brooklyn",
                addressRegion: "NY",
                postalCode: "11238",
            },
        },
        organizer: {
            "@type": "Organization",
            name: "The Se7en BK",
            url: "https://se7enbk.com",
        },
        image: event.image,
        isAccessibleForFree: event.price?.toLowerCase().includes("free"),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    };

    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
            />

            {/* Hero */}
            <div className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-se7en-black via-se7en-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12 max-w-8xl mx-auto">
                    <Link href="/events" className="inline-flex items-center gap-2 text-white/40 hover:text-se7en-amber text-xs font-sans uppercase tracking-widest transition-colors duration-200 mb-6">
                        <ArrowLeft size={12} strokeWidth={1.5} />
                        All Events
                    </Link>
                    <div className="flex flex-wrap gap-2 mb-3">
                        <span className={categoryMap[event.category] ?? "category-creative"}>{event.category}</span>
                        {event.tags.map((tag) => (
                            <span key={tag} className="text-[0.65rem] font-sans uppercase tracking-widest text-white/40 border border-white/10 px-2 py-1">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h1 className="font-serif text-display-md lg:text-display-lg text-se7en-offwhite">
                        {event.title}
                    </h1>
                    {event.subtitle && (
                        <p className="text-white/60 font-sans text-base mt-2">{event.subtitle}</p>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="max-w-8xl mx-auto px-6 lg:px-12 py-12">
                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Main */}
                    <div className="lg:col-span-2">
                        <p className="text-white/70 font-sans text-base leading-relaxed">
                            {event.description}
                        </p>

                        {event.recurring && (
                            <div className="mt-8 p-6 border border-se7en-amber/20 bg-se7en-amber/5">
                                <p className="text-se7en-amber font-sans text-sm uppercase tracking-widest mb-2">Recurring Event</p>
                                <p className="text-se7en-offwhite font-serif text-xl">
                                    Every {event.recurringDay} · The Se7en
                                </p>
                                <p className="text-white/50 text-sm font-sans mt-1">{event.time}</p>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Date/Time/Price */}
                        <div className="card-dark p-6 space-y-4">
                            <div className="flex items-start gap-3">
                                <Calendar size={16} strokeWidth={1.5} className="text-se7en-amber mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-label-sm text-white/40 mb-1">Date</p>
                                    <p className="text-se7en-offwhite font-sans text-sm">{formatDate(event.date)}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock size={16} strokeWidth={1.5} className="text-se7en-amber mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-label-sm text-white/40 mb-1">Time</p>
                                    <p className="text-se7en-offwhite font-sans text-sm">{event.time}</p>
                                </div>
                            </div>
                            {event.price && (
                                <div className="flex items-start gap-3">
                                    <Tag size={16} strokeWidth={1.5} className="text-se7en-amber mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="text-label-sm text-white/40 mb-1">Admission</p>
                                        <p className="text-se7en-offwhite font-sans text-sm">{event.price}</p>
                                    </div>
                                </div>
                            )}
                            {event.capacity && (
                                <div className="flex items-start gap-3">
                                    <span className="text-se7en-amber text-sm mt-0.5 flex-shrink-0">👥</span>
                                    <div>
                                        <p className="text-label-sm text-white/40 mb-1">Capacity</p>
                                        <p className="text-se7en-offwhite font-sans text-sm">{event.capacity}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* CTAs */}
                        <div className="space-y-3">
                            <a href={event.rsvpUrl} className="btn-primary w-full justify-center">
                                RSVP / Get Tickets
                            </a>
                            <button className="btn-outline w-full justify-center flex items-center gap-2">
                                <Share2 size={14} strokeWidth={1.5} />
                                Share Event
                            </button>
                        </div>

                        {/* Location */}
                        <div className="card-dark p-5">
                            <p className="text-label-sm text-white/40 mb-3">Location</p>
                            <p className="text-se7en-offwhite font-sans text-sm font-medium">The Se7en</p>
                            <p className="text-white/50 text-sm font-sans">677 Washington Ave</p>
                            <p className="text-white/50 text-sm font-sans">Brooklyn, NY 11238</p>
                            <a
                                href="https://maps.google.com/?q=677+Washington+Ave+Brooklyn+NY"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-se7en-amber text-sm font-sans mt-3 inline-block hover:underline underline-offset-4"
                            >
                                Get Directions →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
