import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function LivingRoomHighlight() {
    return (
        <section className="py-20 lg:py-28 bg-se7en-charcoal overflow-hidden">
            <div className="max-w-8xl mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image side */}
                    <div className="relative order-2 lg:order-1">
                        <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 overflow-hidden">
                            <Image
                                src="/images/living-room-hero.jpg"
                                alt="The Living Room Series — weekly open mic at The Se7en"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 80vw, 40vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-se7en-black/60 to-transparent" />
                        </div>

                        {/* Floating badge */}
                        <div className="absolute -bottom-6 -right-3 lg:-right-8 bg-se7en-amber p-5 max-w-[180px]">
                            <p className="text-se7en-black font-serial text-xs uppercase tracking-widest font-sans font-semibold leading-tight">
                                Every Wednesday
                            </p>
                            <p className="text-se7en-black font-serif text-xl mt-1 leading-tight">
                                7 PM – 11 PM
                            </p>
                            <p className="text-se7en-black/70 text-[0.65rem] font-sans mt-1 uppercase tracking-wider">
                                Free Admission
                            </p>
                        </div>

                        {/* Vertical text */}
                        <div className="absolute -left-8 top-0 bottom-0 hidden lg:flex items-center">
                            <p
                                className="text-white/15 text-[0.65rem] font-sans uppercase tracking-[0.3em] rotate-180"
                                style={{ writingMode: "vertical-rl" }}
                            >
                                LIVING ROOM SERIES · EST. 2022
                            </p>
                        </div>
                    </div>

                    {/* Copy side */}
                    <div className="order-1 lg:order-2">
                        <p className="section-tag">Every Wednesday</p>
                        <h2 className="font-serif text-display-md lg:text-[3.5rem] lg:leading-[1.02] text-se7en-offwhite mb-6">
                            The Living Room
                            <br />
                            <em className="text-se7en-amber">Series</em>
                        </h2>

                        <p className="text-white/60 font-sans text-base leading-relaxed mb-4">
                            Brooklyn&apos;s most intimate creative gathering. Musicians, poets, visual artists, and the culturally curious — every Wednesday at The Se7en.
                        </p>
                        <p className="text-white/50 font-sans text-sm leading-relaxed mb-8">
                            Equal parts open mic and curated showcase. Bring your voice, your instrument, your canvas. Or just show up and be moved.
                        </p>

                        {/* What to expect */}
                        <div className="grid grid-cols-2 gap-3 mb-8">
                            {[
                                "Live Musical Performances",
                                "Open Mic Slots",
                                "Spoken Word",
                                "Visual Art Showcase",
                                "Community Connection",
                                "Cocktails & Conversation",
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-se7en-amber flex-shrink-0" />
                                    <p className="text-white/50 text-sm font-sans">{item}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Link href="/living-room-series" className="btn-primary">
                                Learn More
                                <ArrowRight size={15} strokeWidth={1.5} />
                            </Link>
                            <Link href="/living-room-series#submit" className="btn-outline">
                                Submit to Perform
                            </Link>
                        </div>

                        {/* Instagram handle */}
                        <p className="mt-6 text-white/30 text-sm font-sans">
                            Follow{" "}
                            <a
                                href="https://www.instagram.com/livingroomseriesny/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-se7en-amber hover:underline underline-offset-4"
                            >
                                @livingroomseriesny
                            </a>{" "}
                            for updates
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
