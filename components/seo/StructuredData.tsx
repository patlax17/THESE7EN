export default function StructuredData() {
    const localBusiness = {
        "@context": "https://schema.org",
        "@type": ["BarOrPub", "LocalBusiness", "EntertainmentBusiness"],
        name: "The Se7en",
        alternateName: "Se7en BK",
        description:
            "Brooklyn's premier creative cultural venue — hosting NYFW afterparties, live music nights, brand activations, and The Living Room Series every Wednesday.",
        url: "https://se7enbk.com",
        telephone: "",
        email: "se7enbkevents@gmail.com",
        address: {
            "@type": "PostalAddress",
            streetAddress: "677 Washington Ave",
            addressLocality: "Brooklyn",
            addressRegion: "NY",
            postalCode: "11238",
            addressCountry: "US",
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: 40.6719,
            longitude: -73.9607,
        },
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
                opens: "16:00",
                closes: "00:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Friday", "Saturday"],
                opens: "16:00",
                closes: "02:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Sunday"],
                opens: "16:00",
                closes: "01:00",
            },
        ],
        servesCuisine: ["Cocktails", "Craft Beer", "Appetizers"],
        priceRange: "$$",
        sameAs: [
            "https://www.instagram.com/se7en.bk/",
            "https://www.instagram.com/livingroomseriesny/",
        ],
        currenciesAccepted: "USD",
        paymentAccepted: "Cash, Credit Card",
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
    );
}
