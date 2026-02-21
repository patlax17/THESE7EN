import Image from "next/image";
import CorporateInquiryForm from "@/components/forms/CorporateInquiryForm";
import { ArrowRight } from "lucide-react";

const eventTypes = [
    {
        title: "Brand Activations",
        desc: "Immersive product launches and experiential marketing events for fashion, beauty, and lifestyle brands.",
        icon: "⚡",
    },
    {
        title: "NYFW Afterparties",
        desc: "The industry's preferred Brooklyn de-compression space — intimate, curated, unforgettable.",
        icon: "✦",
    },
    {
        title: "Museum Collaborations",
        desc: "Cultural institution programming and after-hours events that extend the museum's dialogue into nightlife.",
        icon: "◈",
    },
    {
        title: "College Organizations",
        desc: "Semi-private hosted evenings for campus orgs seeking a culturally elevated New York experience.",
        icon: "◉",
    },
    {
        title: "Creative Industry Mixers",
        desc: "Networking events for the fashion, media, art, and tech creative class of Brooklyn and beyond.",
        icon: "◈",
    },
    {
        title: "Listening Sessions",
        desc: "Artist album previews, podcast debuts, and curated sonic experiences in our intimate setting.",
        icon: "♪",
    },
];

export default function PrivateEventsPage() {
    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            {/* Hero */}
            <div className="relative py-24 lg:py-36 overflow-hidden">
                <Image
                    src="/images/gallery-2.jpg"
                    alt="Private events at The Se7en"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-se7en-black/50 via-se7en-black/70 to-se7en-black" />
                <div className="relative z-10 max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag">Private Events</p>
                    <h1 className="font-serif text-display-xl text-se7en-offwhite max-w-3xl mb-6">
                        Your vision.
                        <br />
                        <em className="text-se7en-amber">Our stage.</em>
                    </h1>
                    <p className="text-white/60 font-sans text-base lg:text-lg max-w-xl leading-relaxed mb-8">
                        The Se7en is Brooklyn&apos;s most culturally sophisticated private event canvas — where brands, institutions, and creatives bring their most ambitious evenings to life.
                    </p>
                    <a href="#inquire" className="btn-primary">
                        Start Your Inquiry
                        <ArrowRight size={15} strokeWidth={1.5} />
                    </a>
                </div>
            </div>

            {/* Venue Specs */}
            <section className="py-12 bg-se7en-charcoal border-b border-white/5">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        {[
                            { label: "Capacity", value: "Up to 150" },
                            { label: "Av. Event Duration", value: "4–6 hours" },
                            { label: "Location", value: "Crown Heights, BK" },
                            { label: "Contact", value: "se7enbkevents@gmail.com" },
                        ].map((item) => (
                            <div key={item.label} className="border-r border-white/5 last:border-r-0 px-4">
                                <p className="font-serif text-2xl lg:text-3xl text-se7en-amber mb-1">{item.value}</p>
                                <p className="text-white/40 text-xs font-sans uppercase tracking-widest">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Event Type Grid */}
            <section className="py-20 lg:py-28 bg-se7en-black">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag">We Host</p>
                    <h2 className="font-serif text-display-md text-se7en-offwhite mb-12">
                        Every kind of cultural moment
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {eventTypes.map((type) => (
                            <div
                                key={type.title}
                                className="card-dark p-7 group"
                            >
                                <p className="text-2xl mb-4">{type.icon}</p>
                                <h3 className="font-serif text-xl text-se7en-offwhite group-hover:text-se7en-amber transition-colors duration-300 mb-2">
                                    {type.title}
                                </h3>
                                <p className="text-white/50 text-sm font-sans leading-relaxed">{type.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery strip */}
            <section className="py-4 bg-se7en-charcoal">
                <div className="grid grid-cols-3 gap-2 max-w-8xl mx-auto px-6 lg:px-12">
                    {[
                        { src: "/images/gallery-1.jpg", alt: "Creative crowd" },
                        { src: "/images/hero-bg.jpg", alt: "Se7en interior" },
                        { src: "/images/gallery-3.jpg", alt: "DJ at Se7en" },
                    ].map((img) => (
                        <div key={img.src} className="relative aspect-[4/3] overflow-hidden">
                            <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="33vw" />
                            <div className="absolute inset-0 bg-se7en-black/20" />
                        </div>
                    ))}
                </div>
            </section>

            {/* Inquiry Form */}
            <section id="inquire" className="py-20 lg:py-28 bg-se7en-black">
                <div className="max-w-3xl mx-auto px-6 lg:px-12">
                    <div className="mb-12">
                        <p className="section-tag">Get In Touch</p>
                        <h2 className="font-serif text-display-md text-se7en-offwhite mb-4">
                            Event Inquiry
                        </h2>
                        <p className="text-white/50 font-sans text-base leading-relaxed">
                            Tell us about your vision. Our events team responds within 48 hours.
                        </p>
                    </div>
                    <CorporateInquiryForm />
                </div>
            </section>
        </div>
    );
}
