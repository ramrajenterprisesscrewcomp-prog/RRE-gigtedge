import { Container } from "../ui/Container";

interface PageHeaderProps {
    title: string;
    description: string;
    backgroundImage?: string;
}

export function PageHeader({ title, description, backgroundImage }: PageHeaderProps) {
    return (
        <div className="relative py-20 bg-gray-900 overflow-hidden">
            {backgroundImage && (
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-30"
                    style={{ backgroundImage: `url('${backgroundImage}')` }}
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-gray-900" />
            <Container className="relative z-10 text-center">
                <h1 className="text-4xl font-serif font-bold text-white sm:text-5xl">{title}</h1>
                <p className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
                    {description}
                </p>
            </Container>
        </div>
    );
}
