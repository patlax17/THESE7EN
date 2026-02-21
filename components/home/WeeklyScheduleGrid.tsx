import Link from "next/link";

const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const schedule = [
    { day: "MON", closed: true, events: [] },
    { day: "TUE", closed: false, events: [{ title: "Happy Hour", time: "4–8 PM", tag: "Daily" }] },
    {
        day: "WED",
        closed: false,
        highlight: true,
        events: [
            { title: "Happy Hour", time: "4–7 PM", tag: "Daily" },
            { title: "The Living Room Series", time: "7–11 PM", tag: "Weekly", featured: true },
        ],
    },
    { day: "THU", closed: false, events: [{ title: "Happy Hour", time: "4–8 PM", tag: "Daily" }] },
    {
        day: "FRI",
        closed: false,
        events: [
            { title: "Happy Hour", time: "4–7 PM", tag: "Daily" },
            { title: "Curated Music Night", time: "9 PM–2 AM", tag: "Weekly" },
        ],
    },
    {
        day: "SAT",
        closed: false,
        events: [{ title: "Private & Public Events", time: "Varies", tag: "Weekly" }],
    },
    {
        day: "SUN",
        closed: false,
        events: [{ title: "Chill Sunday Vibes", time: "4 PM–1 AM", tag: "Weekly" }],
    },
];

export default function WeeklyScheduleGrid() {
    const currentDay = days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

    return (
        <section className="py-20 lg:py-28 bg-se7en-black">
            <div className="max-w-8xl mx-auto px-6 lg:px-12">
                {/* Header */}
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <p className="section-tag">Programming</p>
                        <h2 className="font-serif text-display-md text-se7en-offwhite">
                            Weekly at The Se7en
                        </h2>
                    </div>
                    <Link href="/events" className="hidden md:inline-flex btn-ghost text-sm">
                        Full Calendar →
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {schedule.map((dayItem) => {
                        const isToday = dayItem.day === currentDay;
                        const isWedn = dayItem.day === "WED";
                        return (
                            <div
                                key={dayItem.day}
                                className={`p-4 min-h-[160px] flex flex-col border transition-colors duration-200 ${dayItem.closed
                                        ? "border-white/5 bg-white/[0.01]"
                                        : isWedn
                                            ? "border-se7en-amber/30 bg-se7en-amber/5"
                                            : isToday
                                                ? "border-white/20 bg-white/5"
                                                : "border-white/5 bg-se7en-charcoal hover:border-white/10"
                                    }`}
                            >
                                {/* Day label */}
                                <div className="flex items-center justify-between mb-3">
                                    <p
                                        className={`text-label-sm ${isWedn ? "text-se7en-amber" : isToday ? "text-se7en-offwhite" : "text-white/30"
                                            }`}
                                    >
                                        {dayItem.day}
                                    </p>
                                    {isToday && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-se7en-amber animate-pulse-slow" />
                                    )}
                                    {isWedn && !isToday && (
                                        <span className="text-[0.55rem] uppercase tracking-widest text-se7en-amber border border-se7en-amber/30 px-1.5 py-0.5">
                                            ★
                                        </span>
                                    )}
                                </div>

                                {/* Events */}
                                {dayItem.closed ? (
                                    <p className="text-white/15 text-xs font-sans mt-auto">Closed</p>
                                ) : (
                                    <div className="space-y-2 flex-1">
                                        {dayItem.events.map((ev, idx) => (
                                            <div key={idx}>
                                                <p
                                                    className={`text-xs font-sans font-medium ${(ev as { featured?: boolean }).featured
                                                            ? "text-se7en-amber"
                                                            : "text-se7en-offwhite/80"
                                                        }`}
                                                >
                                                    {ev.title}
                                                </p>
                                                <p className="text-[0.65rem] font-sans text-white/30 mt-0.5">{ev.time}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Wednesday callout */}
                <div className="mt-6 flex items-center gap-3 py-4 px-5 border border-se7en-amber/20 bg-se7en-amber/5">
                    <span className="text-se7en-amber text-lg">★</span>
                    <p className="text-sm font-sans text-white/60">
                        <strong className="text-se7en-offwhite">Every Wednesday:</strong> The Living Room Series — Live performance, open mic, creative community gathering.{" "}
                        <Link href="/living-room-series" className="text-se7en-amber underline underline-offset-4 hover:no-underline">
                            Learn more →
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    );
}
