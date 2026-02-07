import { Helmet } from "react-helmet-async";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { PageHeader } from "../components/layout/PageHeader";
import { ProductCard } from "../components/products/ProductCard";
import { giftSets } from "@/data/products";

export function GiftSets() {
    return (
        <>
            <Helmet>
                <title>Corporate Gift Sets | RRE Corporate Gift</title>
                <meta name="description" content="Explore our premium range of corporate gift sets, combo kits, and welcome hampers suitable for employees and clients." />
            </Helmet>

            <PageHeader
                title="Premium Gift Sets"
                description="Curated combinations of functionality and elegance. Perfect for employee onboarding, festivals, and client appreciation."
                backgroundImage="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=2000&auto=format&fit=crop"
            />

            <Section>
                <Container>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {giftSets.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
