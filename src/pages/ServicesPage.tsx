import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import projectExterior1 from "@/assets/project-exterior-1.jpg";
import projectInterior1 from "@/assets/project-interior-1.jpg";
import projectWalkthrough1 from "@/assets/project-walkthrough-1.jpg";
import projectExterior2 from "@/assets/project-exterior-2.jpg";
import projectInterior2 from "@/assets/project-interior-2.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const services = [
    {
        id: "exterior",
        title: "3D Exterior",
        subtitle: "Visualization",
        description: "Photorealistic exterior renderings that showcase architectural beauty from every angle.",
        image: projectExterior1,
        features: ["Photorealistic renders", "Day & night scenes", "Landscape integration", "Multiple angles"],
    },
    {
        id: "interior",
        title: "3D Interior",
        subtitle: "Design",
        description: "Stunning interior visualizations that bring spaces to life with perfect lighting and materials.",
        image: projectInterior1,
        features: ["Material accuracy", "Lighting design", "Furniture staging", "Color variations"],
    },
    {
        id: "walkthrough",
        title: "3D Walkthrough",
        subtitle: "Animation",
        description: "Cinematic animations that guide viewers through your architectural masterpiece.",
        image: projectWalkthrough1,
        features: ["Cinematic quality", "Smooth transitions", "Background music", "4K delivery"],
    },
    {
        id: "floorplan",
        title: "3D Floor Plan",
        subtitle: "Bird's Eye View",
        description: "Clear, detailed floor plans that help clients understand spatial layouts instantly.",
        image: projectExterior2,
        features: ["Bird's eye view", "Furniture layout", "Scale accuracy", "Color coded"],
    },
    {
        id: "vr",
        title: "Virtual Reality",
        subtitle: "Immersive Tours",
        description: "Step inside your designs with cutting-edge VR experiences for ultimate immersion.",
        image: projectInterior2,
        features: ["VR headset ready", "Interactive elements", "Real-time explore", "Remote viewing"],
    },
    {
        id: "panorama",
        title: "360° Panorama",
        subtitle: "Interactive Views",
        description: "Interactive panoramic views that let clients look around freely from any vantage point.",
        image: heroBg,
        features: ["360° rotation", "Hotspot navigation", "Mobile friendly", "Easy sharing"],
    },
];

// Scroll animation hook
const useScrollReveal = () => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};

// Service Card Component
const ServiceCard = ({ service, index, navigate }: {
    service: typeof services[0];
    index: number;
    navigate: ReturnType<typeof useNavigate>;
}) => {
    const { ref, isVisible } = useScrollReveal();
    const isReversed = index % 2 !== 0;

    return (
        <div
            ref={ref}
            className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
                }`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <div className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-8 lg:gap-16 items-center`}>
                {/* Image */}
                <div className="lg:w-3/5 w-full">
                    <div className="relative group">
                        {/* Glow effect */}
                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent rounded-[2rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        {/* Image container */}
                        <div className="relative overflow-hidden rounded-[2rem] bg-secondary/50">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full aspect-[16/10] object-cover transition-all duration-700 group-hover:scale-105"
                            />
                            {/* Subtle overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:w-2/5 w-full space-y-6">
                    {/* Number badge */}
                    <span className="inline-block text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
                        0{index + 1}
                    </span>

                    {/* Title */}
                    <div>
                        <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
                            {service.title}
                        </h2>
                        <p className="text-lg text-primary font-medium mt-1">{service.subtitle}</p>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        {service.description}
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Check className="w-4 h-4 text-primary" />
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <Button
                        variant="outline"
                        className="group rounded-full px-6 border-foreground/20 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                        onClick={() => navigate("/contact")}
                    >
                        Get a Quote
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

const ServicesPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background relative">
            {/* Subtle dot grid background */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                    opacity: "var(--dot-opacity)",
                }}
            />

            {/* Ambient glow */}
            <div
                className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[150px] pointer-events-none"
                style={{ background: "var(--ambient-glow)" }}
            />

            <Header />

            <main className="relative pt-32 pb-20">
                {/* Hero */}
                <section className="container mx-auto px-4 mb-24">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        {/* Badge */}
                        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-xs font-medium tracking-widest uppercase text-muted-foreground border border-border">
                            Our Services
                        </span>

                        {/* Heading */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1]">
                            Bringing Your
                            <span className="block text-primary">Vision to Life</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Premium 3D visualization services crafted with precision and artistry.
                            We transform architectural concepts into stunning visual experiences.
                        </p>
                    </div>
                </section>

                {/* Services */}
                <section className="container mx-auto px-4">
                    <div className="space-y-32 lg:space-y-40">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={service.id}
                                service={service}
                                index={index}
                                navigate={navigate}
                            />
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="container mx-auto px-4 mt-32">
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary to-primary/80 p-12 md:p-16 lg:p-20">
                        {/* Background pattern */}
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                                backgroundSize: "24px 24px",
                            }}
                        />

                        <div className="relative text-center max-w-2xl mx-auto space-y-6">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground">
                                Ready to Start?
                            </h2>
                            <p className="text-primary-foreground/80 text-lg">
                                Let's discuss your project and create something extraordinary together.
                            </p>
                            <Button
                                size="lg"
                                className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 font-medium"
                                onClick={() => navigate("/contact")}
                            >
                                Get in Touch
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default ServicesPage;
