import { Helmet } from "react-helmet-async";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { PageHeader } from "../components/layout/PageHeader";

const brands = [
    "Sheaffer", "Cross", "Nautica", "Giordano", "Brillaire", "Remaxx", "Swiss Military", "Urban Gear"
];

export function Brands() {
    return (
        <>
            <Helmet>
                <title>Premium Brands | RRE Corporate Gift</title>
                <meta name="description" content="Authorized distributor for premium brands like Sheaffer, Cross, Nautica, and more." />
            </Helmet>

            <PageHeader
                title="Our Partner Brands"
                description="We collaborate with world-renowned brands to bring you the finest corporate gifting options."
                backgroundImage="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=2000&auto=format&fit=crop"
            />

            <Section>
                <Container>
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4 lg:gap-8">
                        {brands.map((brand) => (
                            <div key={brand} className="flex aspect-video items-center justify-center rounded-lg border bg-white p-8 shadow-sm transition-all hover:shadow-md hover:border-primary/20">
                                <span className="text-xl font-bold text-gray-700">{brand}</span>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
