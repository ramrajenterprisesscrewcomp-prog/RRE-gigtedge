import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { cn } from '@/utils/cn';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Gift Sets', href: '/gift-sets' },
    { name: 'Leather Bags', href: '/leather-bags' },
    { name: 'Notebooks', href: '/notebooks' },
    { name: 'Tech', href: '/tech-accessories' },
    { name: 'Brands', href: '/brands' },
    { name: 'Contact', href: '/about' },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
            )}
        >
            <Container>
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-primary/10 p-2 rounded-full">
                            <ShoppingBag className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-serif text-xl font-bold tracking-tight text-text">RRE Corporate Gift</span>
                            <span className="text-[10px] uppercase tracking-wider text-gray-500 hidden sm:block">Ramraj Enterprises</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    location.pathname === link.href ? "text-primary font-semibold" : "text-gray-600"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button size="sm" className="gap-2">
                            <Phone className="w-4 h-4" />
                            <span>Get Quote</span>
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden p-2 text-gray-600"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Nav */}
                <div
                    className={cn(
                        "fixed inset-x-0 top-[70px] bottom-0 bg-white border-t p-4 shadow-lg lg:hidden transition-all duration-300 ease-in-out origin-top overflow-y-auto",
                        isOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
                        isScrolled ? "top-[70px]" : "top-[88px]"
                    )}
                >
                    <div className="flex flex-col gap-4 min-h-full pb-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={cn(
                                    "text-lg font-medium py-3 border-b border-gray-100",
                                    location.pathname === link.href ? "text-primary" : "text-gray-600"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Button className="w-full gap-2 mt-4 py-6 text-lg" onClick={() => window.open('tel:+919840176592')}>
                            <Phone className="w-5 h-5" />
                            <span>Call Now</span>
                        </Button>
                    </div>
                </div>
            </Container>
        </nav>
    );
}
