import Link from "next/link";

const faqs = [
    {
        q: "What is the dress code?",
        a: "We don't police fashion — we celebrate it. Come elevated. Think editorial, not clubwear. The Se7en is a creative space where expression is encouraged and thoughtfulness is rewarded.",
    },
    {
        q: "Is there a cover charge?",
        a: "General admissions varies by event. The Living Room Series every Wednesday is always free. Check individual event pages or our Instagram for up-to-date info.",
    },
    {
        q: "Can I make a reservation?",
        a: "For groups of 6 or more, we recommend reserving. Email se7enbkevents@gmail.com or DM @se7en.bk on Instagram. For private events, use our inquiry form.",
    },
    {
        q: "Is the venue accessible?",
        a: "We are committed to accessibility. Please contact us before your visit and we will do our best to accommodate your needs.",
    },
    {
        q: "What's the nearest subway?",
        a: "Take the 2/3 to Eastern Pkwy–Brooklyn Museum or the B/Q to 7th Ave–Park Slope. We're a short walk from both. Street parking available on Washington Ave and surrounding blocks.",
    },
    {
        q: "Do you host private events?",
        a: "Yes — brand activations, NYFW afterparties, museum collaborations, college org nights, listening sessions, and more. Visit our Private Events page to inquire.",
    },
];

export default function VisitPage() {
    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            {/* Header */}
            <div className="py-16 lg:py-20 border-b border-white/5">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag">Plan Your Visit</p>
                    <h1 className="font-serif text-display-lg text-se7en-offwhite">Visit The Se7en</h1>
                </div>
            </div>

            <div className="max-w-8xl mx-auto px-6 lg:px-12 py-12">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left Column */}
                    <div className="space-y-12">
                        {/* Location */}
                        <div>
                            <p className="section-tag">Location</p>
                            <h2 className="font-serif text-2xl text-se7en-offwhite mb-4">677 Washington Ave</h2>
                            <p className="text-white/60 font-sans text-sm mb-1">Brooklyn, NY 11238</p>
                            <p className="text-white/40 font-sans text-sm mb-4">Crown Heights / Prospect Heights intersection</p>
                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="https://maps.google.com/?q=677+Washington+Ave+Brooklyn+NY+11238"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-outline text-sm py-2.5 px-5"
                                >
                                    Get Directions
                                </a>
                                <a
                                    href="https://maps.google.com/?q=677+Washington+Ave+Brooklyn+NY+11238"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-ghost text-sm"
                                >
                                    Open in Google Maps →
                                </a>
                            </div>
                        </div>

                        {/* Hours */}
                        <div>
                            <p className="section-tag">Hours</p>
                            <div className="space-y-2">
                                {[
                                    { day: "Monday", hours: "Closed" },
                                    { day: "Tuesday", hours: "4:00 PM – 12:00 AM" },
                                    { day: "Wednesday ★", hours: "4:00 PM – 12:00 AM · Living Room Series 7–11 PM" },
                                    { day: "Thursday", hours: "4:00 PM – 12:00 AM" },
                                    { day: "Friday", hours: "4:00 PM – 2:00 AM" },
                                    { day: "Saturday", hours: "4:00 PM – 2:00 AM" },
                                    { day: "Sunday", hours: "4:00 PM – 1:00 AM" },
                                ].map((item) => (
                                    <div
                                        key={item.day}
                                        className={`flex items-start justify-between gap-4 py-2.5 border-b border-white/5 ${item.day.includes("★") ? "text-se7en-amber" : ""
                                            }`}
                                    >
                                        <p className={`font-sans text-sm ${item.day.includes("★") ? "text-se7en-amber font-medium" : "text-white/70"}`}>
                                            {item.day}
                                        </p>
                                        <p className={`font-sans text-sm text-right ${item.hours === "Closed" ? "text-white/25" : item.day.includes("★") ? "text-se7en-amber/80" : "text-white/50"}`}>
                                            {item.hours}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Transportation */}
                        <div>
                            <p className="section-tag">Getting Here</p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-3 p-4 border border-white/5 bg-se7en-charcoal">
                                    <span className="text-xl flex-shrink-0">🚇</span>
                                    <div>
                                        <p className="text-se7en-offwhite font-sans text-sm font-medium mb-1">Subway</p>
                                        <p className="text-white/50 text-sm font-sans">2/3 to Eastern Pkwy–Brooklyn Museum (8 min walk)</p>
                                        <p className="text-white/50 text-sm font-sans">B/Q to 7th Ave–Park Slope (12 min walk)</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 border border-white/5 bg-se7en-charcoal">
                                    <span className="text-xl flex-shrink-0">🚗</span>
                                    <div>
                                        <p className="text-se7en-offwhite font-sans text-sm font-medium mb-1">Driving & Parking</p>
                                        <p className="text-white/50 text-sm font-sans">Street parking available on Washington Ave and surrounding blocks. No dedicated lot — rideshare recommended on busy nights.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 border border-white/5 bg-se7en-charcoal">
                                    <span className="text-xl flex-shrink-0">🚲</span>
                                    <div>
                                        <p className="text-se7en-offwhite font-sans text-sm font-medium mb-1">Citi Bike</p>
                                        <p className="text-white/50 text-sm font-sans">Multiple Citi Bike stations within 2 blocks on Washington Ave.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Dress Code */}
                        <div>
                            <p className="section-tag">Dress Guidance</p>
                            <div className="p-6 border border-se7en-amber/20 bg-se7en-amber/5">
                                <p className="font-serif text-xl text-se7en-offwhite mb-3">Come elevated.</p>
                                <p className="text-white/60 font-sans text-sm leading-relaxed">
                                    The Se7en is a creative space — editorial, not nightclub. Think: fashion forward, Afro-modern, culturally aware. We welcome individual expression. There&apos;s no strict dress code, but we celebrate those who come with intention.
                                </p>
                                <p className="text-white/40 font-sans text-xs mt-3 uppercase tracking-widest">
                                    Dress as if the culture is watching. Because it is.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-12">
                        {/* Map embed placeholder */}
                        <div>
                            <p className="section-tag">Map</p>
                            <div className="w-full aspect-[4/3] bg-se7en-charcoal border border-white/5 overflow-hidden">
                                <iframe
                                    title="The Se7en location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.8!2d-73.9607!3d40.6719!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25ba3ba1c6b71%3A0x0!2s677+Washington+Ave%2C+Brooklyn%2C+NY+11238!5e0!3m2!1sen!2sus!4v1600000000000"
                                    className="w-full h-full opacity-80 grayscale"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>

                        {/* FAQ */}
                        <div>
                            <p className="section-tag">FAQ</p>
                            <h2 className="font-serif text-2xl text-se7en-offwhite mb-6">
                                Good to know before you come
                            </h2>
                            <div className="divide-y divide-white/5">
                                {faqs.map((faq) => (
                                    <details key={faq.q} className="group py-4">
                                        <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                                            <p className="text-se7en-offwhite font-sans text-sm font-medium group-hover:text-se7en-amber transition-colors duration-200">
                                                {faq.q}
                                            </p>
                                            <span className="text-se7en-amber flex-shrink-0 text-lg leading-none group-open:rotate-45 transition-transform duration-200">+</span>
                                        </summary>
                                        <p className="text-white/50 font-sans text-sm leading-relaxed mt-3 pr-6">
                                            {faq.a}
                                        </p>
                                    </details>
                                ))}
                            </div>
                        </div>

                        {/* Accessibility */}
                        <div className="p-5 border border-white/5 bg-se7en-charcoal">
                            <p className="text-se7en-offwhite font-sans text-sm font-medium mb-2">♿ Accessibility</p>
                            <p className="text-white/50 text-sm font-sans leading-relaxed">
                                We are committed to making The Se7en accessible to all guests. Please email{" "}
                                <a href="mailto:se7enbkevents@gmail.com" className="text-se7en-amber hover:underline">
                                    se7enbkevents@gmail.com
                                </a>{" "}
                                before your visit and our team will make every accommodation possible.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
