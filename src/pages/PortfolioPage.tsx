import { useState, useRef, useEffect } from "react";
import { useSpring, animated } from "react-spring";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowRight, X } from "lucide-react";
import projectExterior1 from "@/assets/project-exterior-1.jpg";
import projectExterior2 from "@/assets/project-exterior-2.jpg";
import projectInterior1 from "@/assets/project-interior-1.jpg";
import projectInterior2 from "@/assets/project-interior-2.jpg";
import projectWalkthrough1 from "@/assets/project-walkthrough-1.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const allProjects = [
    { id: 1, image: projectExterior1, category: "Exterior", title: "Modern Residence", description: "Contemporary residential design with clean lines and natural materials" },
    { id: 2, image: projectInterior1, category: "Interior", title: "Luxury Living", description: "High-end interior with premium finishes and bespoke furniture" },
    { id: 3, image: projectWalkthrough1, category: "Walkthrough", title: "Villa Project", description: "Complete 3D walkthrough of luxury Mediterranean villa" },
    { id: 4, image: projectExterior2, category: "Exterior", title: "Apartment Complex", description: "Multi-story residential building with modern facade" },
    { id: 5, image: projectInterior2, category: "Interior", title: "Master Suite", description: "Elegant bedroom design with natural lighting" },
    { id: 6, image: heroBg, category: "Exterior", title: "Evening Render", description: "Atmospheric evening exterior visualization" },
    { id: 7, image: projectExterior1, category: "Exterior", title: "Commercial Plaza", description: "Modern commercial space with glass curtain walls" },
    { id: 8, image: projectInterior1, category: "Interior", title: "Office Space", description: "Corporate interior with open floor plan" },
    { id: 9, image: projectWalkthrough1, category: "Walkthrough", title: "Resort Tour", description: "Immersive resort walkthrough animation" },
];

const categories = ["All", "Exterior", "Interior", "Walkthrough"];

// Scroll reveal hook
const useScrollReveal = () => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};

// Project Card Component
const ProjectCard = ({ project, index, onClick }: {
    project: typeof allProjects[0];
    index: number;
    onClick: () => void;
}) => {
    const { ref, isVisible } = useScrollReveal();
    const [hovered, setHovered] = useState(false);

    const springProps = useSpring({
        scale: hovered ? 1.05 : 1,
        y: hovered ? -10 : 0,
        config: { mass: 1, tension: 280, friction: 60 }
    });

    return (
        <animated.div
            ref={ref}
            className={`group relative overflow-hidden rounded-2xl cursor-pointer ${isVisible ? "opacity-100" : "opacity-0 translate-y-8"
                }`}
            style={{
                ...springProps,
                transition: "opacity 0.7s ease-out, transform 0.7s ease-out", // Keep fade-in transition
                transitionDelay: `${(index % 3) * 100}ms`
            }}
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                // removed group-hover:scale-110 since parent scales
                />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium mb-2">
                    {project.category}
                </span>
                <h3 className="text-foreground font-heading font-bold text-xl">
                    {project.title}
                </h3>
            </div>

            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/30 transition-colors duration-500" />
        </animated.div>
    );
};

const PortfolioPage = () => {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedProject, setSelectedProject] = useState<typeof allProjects[0] | null>(null);

    const filteredProjects = activeCategory === "All"
        ? allProjects
        : allProjects.filter(p => p.category === activeCategory);

    return (
        <div className="min-h-screen bg-background relative">
            {/* Dot Grid Background */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    backgroundImage: `radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
                    backgroundSize: "32px 32px",
                    opacity: "var(--dot-opacity)",
                }}
            />

            {/* Ambient Glow */}
            <div
                className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[150px] pointer-events-none"
                style={{ background: "var(--ambient-glow)" }}
            />

            <Header />

            <main className="relative pt-32 pb-20">
                {/* Hero */}
                <section className="container mx-auto px-4 mb-16">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        {/* Badge */}
                        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-xs font-medium tracking-widest uppercase text-muted-foreground border border-border">
                            Our Work
                        </span>

                        {/* Heading */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1]">
                            Creative
                            <span className="block text-primary">Portfolio</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Explore our collection of stunning 3D architectural visualizations.
                            Each project showcases our commitment to excellence.
                        </p>
                    </div>
                </section>

                {/* Filter */}
                <section className="container mx-auto px-4 mb-12">
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Grid */}
                <section className="container mx-auto px-4">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                index={index}
                                onClick={() => setSelectedProject(project)}
                            />
                        ))}
                    </div>
                </section>

                {/* CTA */}
                <section className="container mx-auto px-4 mt-24">
                    <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary to-primary/80 p-12 md:p-16">
                        <div
                            className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                                backgroundSize: "24px 24px",
                            }}
                        />

                        <div className="relative text-center max-w-2xl mx-auto space-y-6">
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground">
                                Like What You See?
                            </h2>
                            <p className="text-primary-foreground/80 text-lg">
                                Let's discuss your project and create something extraordinary.
                            </p>
                            <Button
                                size="lg"
                                className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
                                onClick={() => navigate('/contact')}
                            >
                                Start Your Project
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />

            {/* Modal */}
            <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
                <DialogContent className="max-w-4xl p-0 overflow-hidden rounded-2xl border-border">
                    {selectedProject && (
                        <div className="relative">
                            <img
                                src={selectedProject.image}
                                alt={selectedProject.title}
                                className="w-full h-auto"
                            />
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <div className="p-6 bg-background">
                                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium mb-3">
                                    {selectedProject.category}
                                </span>
                                <h3 className="text-foreground font-heading font-bold text-2xl">
                                    {selectedProject.title}
                                </h3>
                                <p className="text-muted-foreground mt-2">
                                    {selectedProject.description}
                                </p>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default PortfolioPage;
