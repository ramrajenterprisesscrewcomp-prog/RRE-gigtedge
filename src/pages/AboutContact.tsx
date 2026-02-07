import { Helmet } from "react-helmet-async";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Container } from "../components/ui/Container";
import { Section } from "../components/ui/Section";
import { PageHeader } from "../components/layout/PageHeader";

export function AboutContact() {
    return (
        <>
            <Helmet>
                <title>About Us & Contact | RRE Corporate Gift</title>
                <meta name="description" content="Contact RRE Corporate Gift for bulk orders in Chennai. 38 years of excellence in premium gifting." />
            </Helmet>

            <PageHeader
                title="About Us & Contact"
                description="Connect with us for bespoke corporate gifting solutions. We are here to help you leave a legacy."
                backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
            />

            <Section>
                <Container>
                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* About Content */}
                        <div className="space-y-6">
                            <h2 className="font-serif text-3xl font-bold">A Legacy of Excellence</h2>
                            <p className="text-lg text-gray-600">
                                Established in 1988, Ramraj Enterprises (RRE Gift) has been a pioneer in the corporate gifting industry in Chennai.
                                With over three decades of experience, we understand the nuances of corporate relationships and the impact of a thoughtful gift.
                            </p>
                            <p className="text-gray-600">
                                We are direct importers and manufacturers, with large-scale warehousing facilities in Gurgaon and Manesar, ensuring
                                we can handle bulk orders of any magnitude with ease. Our commitment to quality, timely delivery, and customization
                                has made us the preferred gifting partner for numerous MNCs and Indian corporates.
                            </p>

                            <div className="mt-8 space-y-4">
                                <h3 className="font-serif text-xl font-semibold">Contact Details</h3>
                                <div className="flex items-start gap-4">
                                    <MapPin className="h-6 w-6 text-primary shrink-0" />
                                    <p className="text-gray-600">
                                        1340, Medavakkam Mambakkam Main Road, Opp. SGR Mahal Go Gas Station, Sithalapakkam, Chennai 600126
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Phone className="h-6 w-6 text-primary shrink-0" />
                                    <div className="text-gray-600">
                                        <p>+91 98401 76592</p>
                                        <p>+91 98400 78714</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Mail className="h-6 w-6 text-primary shrink-0" />
                                    <p className="text-gray-600">orders@rregift.com</p>
                                </div>
                            </div>

                            <div className="mt-8 h-64 w-full rounded-lg bg-gray-200 overflow-hidden">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15555.23230467815!2d80.175!3d12.919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU1JzA4LjQiTiA4MMKwMTAnMzAuMCJF!5e0!3m2!1sen!2sin!4v1625638421000!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    title="RRE Gift Location"
                                ></iframe>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="rounded-lg border bg-white p-8 shadow-sm">
                            <h3 className="mb-6 font-serif text-2xl font-semibold">Request a Quote</h3>
                            <form className="space-y-4" onSubmit={(e) => {
                                e.preventDefault();
                                // Simple WhatsApp redirect for demo
                                const formData = new FormData(e.currentTarget);
                                const text = `New Inquiry:\nName: ${formData.get('name')}\nCompany: ${formData.get('company')}\nProduct: ${formData.get('product')}\nBudget: ${formData.get('budget')}`;
                                window.open(`https://wa.me/919840176592?text=${encodeURIComponent(text)}`, '_blank');
                            }}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                                        <input type="text" id="name" name="name" required className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="company" className="text-sm font-medium">Company Name</label>
                                        <input type="text" id="company" name="company" className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                                        <input type="tel" id="phone" name="phone" required className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                                        <input type="email" id="email" name="email" required className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="product" className="text-sm font-medium">Interested Product Category</label>
                                    <select id="product" name="product" className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary">
                                        <option value="Gift Sets">Corporate Gift Sets</option>
                                        <option value="Bags">Leather Bags</option>
                                        <option value="Notebooks">Notebooks & Diaries</option>
                                        <option value="Tech">Tech Accessories</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="budget" className="text-sm font-medium">Quantity / Budget</label>
                                    <input type="text" id="budget" name="budget" placeholder="e.g. 50 units, ₹500/unit" className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                                    <textarea id="message" name="message" rows={4} className="w-full rounded-md border border-gray-300 p-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"></textarea>
                                </div>

                                <Button type="submit" className="w-full">Send Inquiry via WhatsApp</Button>
                            </form>
                        </div>
                    </div>
                </Container>
            </Section>
        </>
    );
}
