import { Helmet } from "react-helmet-async";
import { ArrowRight, Box, ShieldCheck, Truck } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { ProductCard } from "../components/products/ProductCard";
import { Link } from "react-router-dom";

export function Home() {
    const featuredProducts = [
        {
            id: "CGS-001",
            title: "Executive Diary Combo Set",
            description: "Premium leather-finish diary with metal pen, keychain, and cardholder in a rigid gift box.",
            image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=800&auto=format&fit=crop",
            category: "Gift Sets",
            hsn: "4820",
        },
        {
            id: "TECH-102",
            title: "Smart Desktop Organizer",
            description: "Wooden desktop organizer with built-in clock, calendar, and mobile stand.",
            image: "https://images.unsplash.com/photo-1542487354-feaf93476caa?q=80&w=800&auto=format&fit=crop",
            category: "Desk Items",
            hsn: "4420",
        },
        {
            id: "LBG-205",
            title: "Premium Laptop Messenger Bag",
            description: "Tan PU leather messenger bag with padded laptop compartment and adjustable strap.",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
            category: "Leather Bags",
            hsn: "4202",
        },
        {
            id: "BOT-301",
            title: "Temperature Display Flask",
            description: "500ml vacuum insulated flask with LED temperature display and custom branding area.",
            image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=800&auto=format&fit=crop",
            category: "Drinkware",
            hsn: "9617",
        },
    ];

    return (
        <>
            <Helmet>
                <title>RRE Corporate Gift | Luxury Gifting Solutions Chennai</title>
                <meta name="description" content="Premium corporate gifting since 1988. Bulk orders for luxury gift sets, pure leather bags, and branded accessories." />
            </Helmet>

            {/* Hero Section */}
            <div className="relative h-[90vh] min-h-[500px] w-full overflow-hidden bg-gray-50">
                <div
                    className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-90"
                    style={{ backgroundAttachment: 'fixed' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/40 to-white/10" />

                <Container className="relative flex h-full items-center justify-center text-center">
                    <div className="max-w-3xl space-y-8 animate-fade-in">
                        <h1 className="font-serif text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl">
                            The Art of Consummate <span className="text-primary italic">Corporate Gifting</span>
                        </h1>
                        <p className="mx-auto max-w-2xl text-lg text-gray-600 sm:text-x">
                            Elevate your corporate relationships with premium, customized gift solutions. Serving businesses since 1988 with elegance and reliability.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link to="/gift-sets">
                                <Button size="lg" className="min-w-[160px]">Browse Catalog</Button>
                            </Link>
                            <Button
                                size="lg"
                                variant="outline"
                                className="min-w-[160px] border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                                onClick={() => window.open('https://wa.me/919840176592', '_blank')}
                            >
                                WhatsApp Quote
                            </Button>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Trust Indicators */}
            <div className="border-b bg-white py-12">
                <Container>
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
                        <div className="flex items-center justify-center gap-4 text-center sm:text-left">
                            <div className="rounded-full bg-primary/10 p-4">
                                <ShieldCheck className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-serif text-lg font-medium">38+ Years Legacy</h3>
                                <p className="text-sm text-gray-500">Trusted since 1988</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-4 text-center sm:text-left">
                            <div className="rounded-full bg-primary/10 p-4">
                                <Box className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-serif text-lg font-medium">Bulk & Custom</h3>
                                <p className="text-sm text-gray-500">Branding on all items</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center gap-4 text-center sm:text-left">
                            <div className="rounded-full bg-primary/10 p-4">
                                <Truck className="h-8 w-8 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-serif text-lg font-medium">Pan-India Delivery</h3>
                                <p className="text-sm text-gray-500">Warehouses in NCR</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Featured Collection */}
            <Section>
                <Container>
                    <div className="mb-12 text-center">
                        <h2 className="font-serif text-3xl font-bold text-gray-900 sm:text-4xl">Featured Collections</h2>
                        <p className="mt-4 text-lg text-gray-500">Handpicked selections for your premium corporate needs.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <Link to="/gift-sets">
                            <Button variant="outline" size="lg">View All Products</Button>
                        </Link>
                    </div>
                </Container>
            </Section>

            {/* Categories Grid */}
            <Section className="bg-gray-50">
                <Container>
                    <div className="mb-12 text-center">
                        <h2 className="font-serif text-3xl font-bold text-gray-900 sm:text-4xl">Shop by Category</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        <Link to="/gift-sets" className="group relative h-64 overflow-hidden rounded-lg">
                            <img src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?q=80&w=800&auto=format&fit=crop" alt="Gift Sets" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="font-serif text-2xl font-bold text-white">Gift Sets</h3>
                            </div>
                        </Link>
                        <Link to="/leather-bags" className="group relative h-64 overflow-hidden rounded-lg">
                            <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop" alt="Leather Bags" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="font-serif text-2xl font-bold text-white">Leather Bags</h3>
                            </div>
                        </Link>
                        <Link to="/tech-accessories" className="group relative h-64 overflow-hidden rounded-lg">
                            <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop" alt="Tech" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/50" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <h3 className="font-serif text-2xl font-bold text-white">Tech Gadgets</h3>
                            </div>
                        </Link>
                    </div>
                </Container>
            </Section>

            {/* CTA Section */}
            <Section className="bg-secondary text-white">
                <Container>
                    <div className="flex flex-col items-center justify-center text-center">
                        <h2 className="font-serif text-3xl font-bold mb-4">Ready to place a bulk order?</h2>
                        <p className="mb-8 max-w-2xl text-gray-300">
                            Contact us today for custom quotes, branding options, and corporate discounts.
                            We deliver pan-India with GST invoicing.
                        </p>
                        <Button variant="primary" size="lg" onClick={() => window.open('https://wa.me/919840176592', '_blank')}>
                            Contact on WhatsApp
                        </Button>
                    </div>
                </Container>
            </Section>
        </>
    );
}
