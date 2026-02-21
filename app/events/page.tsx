"use client";

import { useState } from "react";
import EventCard from "@/components/events/EventCard";
import eventsData from "@/content/events.json";

const categories = ["All", "Fashion", "Music", "Creative", "Corporate", "College"];

export default function EventsPage() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filtered =
        activeFilter === "All"
            ? eventsData
            : eventsData.filter(
                (e) => e.category.toLowerCase() === activeFilter.toLowerCase()
            );

    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            {/* Page Header */}
            <div className="py-16 lg:py-20 border-b border-white/5">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag">Brooklyn, NY</p>
                    <h1 className="font-serif text-display-lg text-se7en-offwhite">Events</h1>
                    <p className="text-white/50 font-sans text-base mt-3 max-w-xl">
                        From intimate open mics to NYFW afterparties — cultural programming curated for the creatively elevated.
                    </p>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="sticky top-[var(--nav-height)] z-30 bg-se7en-black/95 backdrop-blur-md border-b border-white/5">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <div className="flex items-center gap-0 overflow-x-auto scrollbar-none">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`px-5 py-4 text-label-sm uppercase tracking-[0.18em] font-sans whitespace-nowrap transition-all duration-200 border-b-2 -mb-px ${activeFilter === cat
                                        ? "text-se7en-amber border-se7en-amber"
                                        : "text-white/40 border-transparent hover:text-white/70"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                        <span className="ml-auto pl-6 text-white/25 text-xs font-sans whitespace-nowrap">
                            {filtered.length} event{filtered.length !== 1 ? "s" : ""}
                        </span>
                    </div>
                </div>
            </div>

            {/* Events Grid */}
            <div className="max-w-8xl mx-auto px-6 lg:px-12 py-12">
                {filtered.length === 0 ? (
                    <div className="py-24 text-center">
                        <p className="text-white/30 font-sans">No events in this category right now.</p>
                        <button
                            onClick={() => setActiveFilter("All")}
                            className="mt-4 btn-ghost text-sm"
                        >
                            Clear filter
                        </button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((event) => (
                            <EventCard key={event.id} event={event} variant="default" />
                        ))}
                    </div>
                )}
            </div>

            {/* Private Events CTA */}
            <div className="max-w-8xl mx-auto px-6 lg:px-12 pb-20">
                <div className="border border-white/10 p-8 lg:p-12 bg-se7en-charcoal flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <p className="section-tag">Host at The Se7en</p>
                        <h3 className="font-serif text-2xl text-se7en-offwhite">
                            Planning a private event?
                        </h3>
                        <p className="text-white/50 text-sm font-sans mt-1">
                            Brand activations · NYFW afterparties · College organizations · Creative mixers
                        </p>
                    </div>
                    <a href="/private-events" className="btn-primary whitespace-nowrap flex-shrink-0">
                        Inquire Now
                    </a>
                </div>
            </div>
        </div>
    );
}
