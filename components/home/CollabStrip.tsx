const collabs = [
    "New York Fashion Week",
    "Brand Activations",
    "Museum Collaborations",
    "College Organizations",
    "Creative Industry Mixers",
    "Listening Sessions",
    "NYFW Afterparties",
    "Cultural Institutions",
    "Media & Press Events",
    "Artist Showcases",
];

export default function CollabStrip() {
    return (
        <section className="py-16 bg-se7en-black border-y border-white/5 overflow-hidden">
            <div className="mb-8 text-center">
                <p className="section-tag">We&apos;ve Hosted</p>
            </div>

            {/* Marquee */}
            <div className="relative overflow-hidden">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-se7en-black to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-se7en-black to-transparent z-10 pointer-events-none" />

                <div className="marquee-track gap-0">
                    {[...collabs, ...collabs].map((item, i) => (
                        <div
                            key={i}
                            className="flex-shrink-0 flex items-center gap-8 px-8"
                        >
                            <span className="font-serif text-xl lg:text-2xl text-white/25 whitespace-nowrap hover:text-se7en-amber transition-colors duration-300 cursor-default">
                                {item}
                            </span>
                            <span className="w-1.5 h-1.5 rounded-full bg-se7en-amber/30 flex-shrink-0" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
