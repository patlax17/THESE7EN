import Link from "next/link";
import eventsData from "@/content/events.json";
import { Clock, ChevronRight } from "lucide-react";

function getUpcomingEvents() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const weekEnd = new Date(today);
    weekEnd.setDate(weekEnd.getDate() + 7);

    const sorted = [...eventsData].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    const todayEvents = sorted.filter((e) => {
        const d = new Date(e.date + "T00:00:00");
        return d.toDateString() === today.toDateString();
    });

    const tomorrowEvents = sorted.filter((e) => {
        const d = new Date(e.date + "T00:00:00");
        return d.toDateString() === tomorrow.toDateString();
    });

    const thisWeekEvents = sorted.filter((e) => {
        const d = new Date(e.date + "T00:00:00");
        return d > tomorrow && d <= weekEnd;
    }).slice(0, 3);

    // Fallback: just take the first 3 upcoming events
    const upcoming = sorted.filter((e) => new Date(e.date + "T00:00:00") >= today).slice(0, 3);

    return { todayEvents, tomorrowEvents, thisWeekEvents, upcoming };
}

const categoryMap: Record<string, string> = {
    fashion: "category-fashion",
    music: "category-music",
    creative: "category-creative",
    corporate: "category-corporate",
    college: "category-college",
};

function StripItem({ event }: { event: (typeof eventsData)[0] }) {
    const date = new Date(event.date + "T00:00:00");
    const day = date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
    const dateNum = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "short" }).toUpperCase();

    return (
        <Link
            href={`/events/${event.slug}`}
            className="group flex-shrink-0 flex items-center gap-4 px-6 py-4 border-r border-white/5 hover:bg-white/5 transition-colors duration-200 min-w-[260px]"
        >
            <div className="text-center flex-shrink-0">
                <p className="text-[0.6rem] font-sans tracking-widest text-se7en-amber">{day}</p>
                <p className="font-serif text-2xl text-se7en-offwhite leading-none">{dateNum}</p>
                <p className="text-[0.6rem] font-sans tracking-widest text-white/40">{month}</p>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-se7en-offwhite text-sm font-sans truncate group-hover:text-se7en-amber transition-colors duration-200">
                    {event.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                    <Clock size={10} strokeWidth={1.5} className="text-white/30" />
                    <p className="text-white/40 text-xs font-sans">{event.time}</p>
                    <span className={`ml-1 ${categoryMap[event.category] ?? "category-creative"}`}>{event.category}</span>
                </div>
            </div>
            <ChevronRight size={14} strokeWidth={1.5} className="text-white/20 group-hover:text-se7en-amber transition-colors duration-200 flex-shrink-0" />
        </Link>
    );
}

export default function NextUpStrip() {
    const { upcoming } = getUpcomingEvents();
    const displayEvents = upcoming.length > 0 ? upcoming : eventsData.slice(0, 3);

    return (
        <section className="bg-se7en-charcoal border-y border-white/5">
            <div className="max-w-8xl mx-auto px-6 lg:px-12">
                <div className="flex items-center">
                    {/* Label */}
                    <div className="flex-shrink-0 border-r border-white/10 pr-6 py-4 mr-0">
                        <p className="text-label-sm text-se7en-amber uppercase tracking-[0.2em] whitespace-nowrap">
                            Next Up
                        </p>
                    </div>

                    {/* Scrollable events */}
                    <div className="flex-1 overflow-x-auto scrollbar-none">
                        <div className="flex">
                            {displayEvents.map((event) => (
                                <StripItem key={event.id} event={event} />
                            ))}
                            <Link
                                href="/events"
                                className="flex-shrink-0 flex items-center gap-2 px-6 py-4 text-label-sm text-white/40 hover:text-se7en-amber transition-colors duration-200 whitespace-nowrap"
                            >
                                All Events
                                <ChevronRight size={12} strokeWidth={1.5} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
