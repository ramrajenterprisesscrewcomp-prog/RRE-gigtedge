import { Button } from "../ui/Button";
import { cn } from "@/utils/cn";
import { MessageCircle } from "lucide-react";

interface ProductCardProps {
    id: string;
    title: string;
    description: string;
    image: string;
    category?: string;
    className?: string;
    hsn?: string; // HSN Code placeholder
}

export function ProductCard({
    id,
    title,
    description,
    image,
    category,
    hsn,
    className,
}: ProductCardProps) {
    const handleQuoteClick = () => {
        const text = `Hi, I would like a quote for *${title}* (ID: ${id}).`;
        window.open(`https://wa.me/919840176592?text=${encodeURIComponent(text)}`, "_blank");
    };

    return (
        <div className={cn("group relative flex flex-col overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-md border border-gray-100", className)}>
            <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onClick={handleQuoteClick}
                />
                {category && (
                    <span className="absolute top-2 right-2 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-gray-900 shadow-sm backdrop-blur-sm">
                        {category}
                    </span>
                )}
            </div>
            <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-serif font-medium text-gray-900 line-clamp-1" title={title}>
                    {title}
                </h3>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2 flex-grow">{description}</p>

                {hsn && (
                    <p className="mt-2 text-xs text-gray-400">HSN: {hsn}</p>
                )}

                <div className="mt-4 flex items-center gap-2">
                    <Button onClick={handleQuoteClick} className="w-full gap-2" variant="outline">
                        <MessageCircle className="h-4 w-4 text-green-600" />
                        <span>Get Quote</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}
