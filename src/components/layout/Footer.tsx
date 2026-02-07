import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <h3 className="font-serif text-2xl font-bold mb-4 text-primary">RRE Corporate Gift</h3>
                        <p className="text-gray-300 text-sm leading-relaxed mb-6">
                            Premium corporate gifting solutions since 1988. We specialize in bulk orders, custom branding, and innovative gift sets for every occasion.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/gift-sets" className="text-gray-300 hover:text-primary text-sm transition-colors">Corporate Gift Sets</Link></li>
                            <li><Link to="/leather-bags" className="text-gray-300 hover:text-primary text-sm transition-colors">Leather Goods</Link></li>
                            <li><Link to="/notebooks" className="text-gray-300 hover:text-primary text-sm transition-colors">Notebooks & Diaries</Link></li>
                            <li><Link to="/tech" className="text-gray-300 hover:text-primary text-sm transition-colors">Tech Accessories</Link></li>
                            <li><Link to="/about" className="text-gray-300 hover:text-primary text-sm transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-serif text-lg font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm text-gray-300">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>
                                    1340, Medavakkam Mambakkam Main Road, Opp. SGR Mahal Go Gas Station, Sithalapakkam, Chennai 600126
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-300">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <div className="flex flex-col">
                                    <span>+91 98401 76592</span>
                                    <span>+91 98400 78714</span>
                                </div>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-300">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span>sales@rrecorpgift.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Business Info */}
                    <div>
                        <h4 className="font-serif text-lg font-semibold mb-6">Business Hours</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li className="flex justify-between">
                                <span>Monday - Saturday</span>
                                <span>9:00 AM - 7:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span>
                                <span>Closed</span>
                            </li>
                        </ul>
                        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
                            <p className="text-xs text-gray-400">
                                GST & HSN invoices available for all B2B orders. Bulk discounts applicable.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Ramraj Enterprises. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
