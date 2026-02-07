import { Helmet } from "react-helmet-async";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { PageHeader } from "../components/layout/PageHeader";
import { ProductCard } from "../components/products/ProductCard";
import { leatherBags } from "@/data/products";

export function LeatherBags() {
    return (
        <>
            <Helmet>
                <title>Corporate Leather Bags | RRE Corporate Gift</title>
                <meta name="description" content="Premium PU leather bags, laptop messengers, duffles, and backpacks for corporate gifting." />
            </Helmet>

            <PageHeader
                title="Luxury Leather Goods"
                description="Sophisticated travel and office gear designed for the modern professional. Custom embossing available."
                backgroundImage="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2000&auto=format&fit=crop"
            />

            <Section>
                <Container>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {leatherBags.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
