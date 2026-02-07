import { Helmet } from "react-helmet-async";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { PageHeader } from "../components/layout/PageHeader";
import { ProductCard } from "../components/products/ProductCard";
import { notebooks } from "@/data/products";

export function Notebooks() {
    return (
        <>
            <Helmet>
                <title>Notebooks & Desk Items | RRE Corporate Gift</title>
                <meta name="description" content="Premium notebooks, diaries, and wooden desktop organizers for corporate desks." />
            </Helmet>

            <PageHeader
                title="Notebooks & Desk Essentials"
                description="Elegant stationery and organizers to enhance productivity and desk aesthetics."
                backgroundImage="https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=2000&auto=format&fit=crop"
            />

            <Section>
                <Container>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {notebooks.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
