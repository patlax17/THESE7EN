import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Tag } from "lucide-react";

interface Event {
    id: string;
    slug: string;
    title: string;
    subtitle?: string;
    date: string;
    time: string;
    category: string;
    tags: string[];
    price?: string;
    image: string;
    featured?: boolean;
}

interface EventCardProps {
    event: Event;
    variant?: "default" | "featured" | "compact";
}

const categoryMap: Record<string, string> = {
    fashion: "category-fashion",
    music: "category-music",
    creative: "category-creative",
    corporate: "category-corporate",
    college: "category-college",
};

function formatDate(dateString: string) {
    const date = new Date(dateString + "T00:00:00");
    return {
        day: date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
        date: date.getDate(),
        month: date.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
    };
}

export default function EventCard({ event, variant = "default" }: EventCardProps) {
    const { day, date, month } = formatDate(event.date);
    const catClass = categoryMap[event.category] ?? "category-creative";

    if (variant === "compact") {
        return (
            <Link href={`/events/${event.slug}`} className="group flex items-center gap-4 py-4 border-b border-white/5 hover:border-se7en-amber/20 transition-colors duration-200">
                {/* Date badge */}
                <div className="flex-shrink-0 w-12 text-center">
                    <p className="text-label-sm text-se7en-amber">{day}</p>
                    <p className="font-serif text-2xl text-se7en-offwhite leading-none">{date}</p>
                    <p className="text-label-sm text-white/40">{month}</p>
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-se7en-offwhite font-sans text-sm truncate group-hover:text-se7en-amber transition-colors duration-200">{event.title}</p>
                    <p className="text-white/40 text-xs font-sans mt-0.5">{event.time}</p>
                </div>
                <span className={catClass}>{event.category}</span>
            </Link>
        );
    }

    if (variant === "featured") {
        return (
            <Link href={`/events/${event.slug}`} className="group relative overflow-hidden card-dark aspect-[4/5] block">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-se7en-black via-se7en-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                    <span className={catClass}>{event.category}</span>
                </div>
                {event.featured && (
                    <div className="absolute top-4 right-4">
                        <span className="text-label-sm text-se7en-amber uppercase tracking-widest border border-se7en-amber/30 px-2 py-1 bg-se7en-black/60">Featured</span>
                    </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 mb-3">
                        <p className="text-label-sm text-se7en-amber">{day} {month} {date}</p>
                    </div>
                    <h3 className="font-serif text-display-md text-se7en-offwhite mb-1 group-hover:text-se7en-amber transition-colors duration-300">{event.title}</h3>
                    {event.subtitle && (
                        <p className="text-white/60 text-sm font-sans">{event.subtitle}</p>
                    )}
                    <div className="flex items-center gap-2 mt-3">
                        <Clock size={12} strokeWidth={1.5} className="text-white/40" />
                        <p className="text-white/40 text-xs font-sans">{event.time}</p>
                        {event.price && (
                            <>
                                <span className="text-white/20">·</span>
                                <p className="text-white/40 text-xs font-sans">{event.price}</p>
                            </>
                        )}
                    </div>
                </div>
            </Link>
        );
    }

    // Default card
    return (
        <Link href={`/events/${event.slug}`} className="group card-dark block overflow-hidden">
            <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-se7en-black/80 to-transparent" />
                <div className="absolute top-4 left-4">
                    <span className={catClass}>{event.category}</span>
                </div>
            </div>
            <div className="p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-shrink-0 text-center border-r border-white/10 pr-3 mr-1">
                        <p className="text-label-sm text-se7en-amber">{day}</p>
                        <p className="font-serif text-3xl text-se7en-offwhite leading-none">{date}</p>
                        <p className="text-label-sm text-white/40">{month}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-xl text-se7en-offwhite group-hover:text-se7en-amber transition-colors duration-300 line-clamp-2">{event.title}</h3>
                        {event.subtitle && (
                            <p className="text-white/50 text-sm font-sans mt-1 line-clamp-1">{event.subtitle}</p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-3 text-white/40 text-xs font-sans">
                    <span className="flex items-center gap-1">
                        <Clock size={11} strokeWidth={1.5} />
                        {event.time}
                    </span>
                    {event.price && (
                        <>
                            <span className="text-white/20">·</span>
                            <span className="flex items-center gap-1">
                                <Tag size={11} strokeWidth={1.5} />
                                {event.price}
                            </span>
                        </>
                    )}
                </div>
            </div>
        </Link>
    );
}
