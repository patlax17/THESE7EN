import Image from "next/image";
import Link from "next/link";

const galleryImages = [
    { src: "/images/hero-bg.jpg", alt: "The Se7en interior — Brooklyn cultural living room", size: "tall" },
    { src: "/images/gallery-1.jpg", alt: "Intimate creative gathering at The Se7en", size: "normal" },
    { src: "/images/gallery-2.jpg", alt: "Craft cocktails at the gold-shelved bar", size: "normal" },
    { src: "/images/gallery-3.jpg", alt: "Live band performance at The Se7en", size: "tall" },
    { src: "/images/gallery-4.jpg", alt: "High energy crowd at Brooklyn night", size: "normal" },
    { src: "/images/living-room-hero.jpg", alt: "The Living Room Series Wednesdays", size: "wide" },
    { src: "/images/gallery-5.jpg", alt: "Stylish company at the bar", size: "tall" },
    { src: "/images/gallery-6.jpg", alt: "Creative industry networking", size: "normal" },
];

export default function GalleryPage() {
    return (
        <div className="min-h-screen bg-se7en-black pt-[var(--nav-height)]">
            {/* Header */}
            <div className="py-16 lg:py-20 border-b border-white/5">
                <div className="max-w-8xl mx-auto px-6 lg:px-12">
                    <p className="section-tag">The Vibe</p>
                    <h1 className="font-serif text-display-lg text-se7en-offwhite">Gallery</h1>
                    <p className="text-white/50 font-sans text-base mt-3 max-w-xl">
                        A visual record of the moments, the crowd, the energy — Brooklyn creative culture in intimate ceremony.
                    </p>
                </div>
            </div>

            {/* Masonry Gallery */}
            <div className="max-w-8xl mx-auto px-6 lg:px-12 py-12">
                <div className="masonry-grid">
                    {galleryImages.map((img, i) => (
                        <div key={i} className="masonry-item group relative overflow-hidden">
                            <Image
                                src={img.src}
                                alt={img.alt}
                                width={800}
                                height={img.size === "tall" ? 1200 : img.size === "wide" ? 600 : 900}
                                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-se7en-black/0 group-hover:bg-se7en-black/30 transition-colors duration-500" />
                            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-se7en-offwhite text-sm font-sans">{img.alt}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Instagram CTA */}
                <div className="mt-16 text-center py-12 border-t border-white/5">
                    <p className="section-tag">See More</p>
                    <h3 className="font-serif text-2xl text-se7en-offwhite mb-4">
                        Follow us on Instagram
                    </h3>
                    <p className="text-white/50 text-sm font-sans mb-6">
                        Real-time updates, event announcements, and the energy in-between.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="https://www.instagram.com/se7en.bk/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                        >
                            @se7en.bk
                        </a>
                        <a
                            href="https://www.instagram.com/livingroomseriesny/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-outline"
                        >
                            @livingroomseriesny
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
