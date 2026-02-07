import { Helmet } from "react-helmet-async";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { PageHeader } from "../components/layout/PageHeader";
import { ProductCard } from "../components/products/ProductCard";
import { techAccessories } from "@/data/products";

export function TechAccessories() {
    return (
        <>
            <Helmet>
                <title>Tech Gadgets & Accessories | RRE Corporate Gift</title>
                <meta name="description" content="Corporate tech gifts including power banks, pendrives, and smart gadgets." />
            </Helmet>

            <PageHeader
                title="Tech & Gadgets"
                description="Modern tech essentials for the digital age. High-utility gifts that leave a lasting impression."
                backgroundImage="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2000&auto=format&fit=crop"
            />

            <Section>
                <Container>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {techAccessories.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                </Container>
            </Section>
        </>
    );
}
