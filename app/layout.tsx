import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StructuredData from "@/components/seo/StructuredData";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
    weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    variable: "--font-cormorant",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
    style: ["normal", "italic"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://se7enbk.com"),
    title: {
        default: "The Se7en | Creative Cultural Venue — Brooklyn, NY",
        template: "%s | The Se7en BK",
    },
    description:
        "The Se7en is Brooklyn's premier creative cultural venue — hosting NYFW afterparties, live music nights, brand activations, and The Living Room Series every Wednesday at 677 Washington Ave.",
    keywords: [
        "Afrocentric venue Brooklyn",
        "creative event space Brooklyn",
        "NYFW afterparty venue Brooklyn",
        "cultural lounge Washington Ave Brooklyn",
        "open mic Brooklyn Wednesday",
        "fashion event space Brooklyn",
        "living room series Brooklyn",
        "Black creative venue NYC",
        "speakeasy Brooklyn",
        "Se7en BK",
        "The Se7en Brooklyn",
    ],
    authors: [{ name: "The Se7en BK" }],
    creator: "The Se7en BK",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://se7enbk.com",
        siteName: "The Se7en BK",
        title: "The Se7en | Creative Cultural Venue — Brooklyn, NY",
        description:
            "Brooklyn's cultural living room — where fashion, sound, and Black creative excellence convene in intimate ceremony.",
        images: [
            {
                url: "/images/og-default.jpg",
                width: 1200,
                height: 630,
                alt: "The Se7en BK — 677 Washington Ave, Brooklyn",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "The Se7en | Creative Cultural Venue — Brooklyn, NY",
        description:
            "Brooklyn's cultural living room — where fashion, sound, and Black creative excellence convene in intimate ceremony.",
        images: ["/images/og-default.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
            <head>
                <link rel="icon" href="/favicon.ico" />
                <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
                <meta name="theme-color" content="#0B0B0B" />
            </head>
            <body className="antialiased">
                <StructuredData />
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
