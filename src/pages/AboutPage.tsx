import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Award, Building, Clock, ArrowRight, CheckCircle, Mail, Phone, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
    { icon: Users, value: "20+", label: "Happy Clients" },
    { icon: Building, value: "50+", label: "Projects Completed" },
    { icon: Award, value: "5+", label: "Years Experience" },
    { icon: Clock, value: "24x7", label: "Support" },
];

const teamMembers = [
    {
        name: "Sandeep Kumar",
        role: "Founder & Lead 3D Artist",
        description: "Visionary leader with a passion for photorealistic architectural visualization.",
    },
    {
        name: "Akash Sharma",
        role: "Senior 3D Artist",
        description: "Expert in lighting and texturing, bringing scenes to life with detail.",
    },
    {
        name: "Kuldeep Kumar",
        role: "3D Modeler",
        description: "Specialist in complex modeling and structural accuracy.",
    },
];

const values = [
    "Photorealistic Quality",
    "Fast Turnaround",
    "Client-Focused Approach",
    "Cutting-Edge Technology",
    "Attention to Detail",
    "Competitive Pricing",
];

// Scroll reveal hook
const useScrollReveal = () => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return { ref, isVisible };
};

const AboutPage = () => {
    const navigate = useNavigate();
    const storySection = useScrollReveal();
    const statsSection = useScrollReveal();
    const teamSection = useScrollReveal();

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
                <section className="container mx-auto px-4 mb-24">
                    <div className="max-w-4xl mx-auto text-center space-y-6">
                        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-xs font-medium tracking-widest uppercase text-muted-foreground border border-border">
                            About Us
                        </span>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1]">
                            Crafting
                            <span className="block text-primary">Visual Excellence</span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Transforming architectural dreams into stunning visual reality since 2020.
                            We're passionate about bringing your vision to life.
                        </p>
                    </div>
                </section>

                {/* Story Section */}
                <section
                    ref={storySection.ref}
                    className={`container mx-auto px-4 mb-32 transition-all duration-1000 ${storySection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
                        }`}
                >
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
                                Our Story
                            </span>
                            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight">
                                5+ Years of
                                <span className="text-primary"> Excellence</span>
                            </h2>
                            <div className="space-y-4 text-muted-foreground leading-relaxed">
                                <p>
                                    Sandeep 3D Modeling was founded in 2020 with a simple mission: to help architects,
                                    developers, and designers communicate their vision through stunning 3D visualizations.
                                </p>
                                <p>
                                    What started as a one-person studio has grown into a team of passionate
                                    3D artists who push the boundaries of architectural visualization.
                                </p>
                            </div>

                            {/* Values */}
                            <div className="grid grid-cols-2 gap-3 pt-4">
                                {values.map((value) => (
                                    <div key={value} className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CheckCircle className="w-4 h-4 text-primary" />
                                        <span>{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative">
                            <div className="relative overflow-hidden rounded-[2rem]">
                                <img
                                    src={heroBg}
                                    alt="Our Work"
                                    className="w-full aspect-[4/3] object-cover"
                                />
                            </div>
                            {/* Floating stat card */}
                            <div
                                className="absolute -bottom-6 -left-6 px-8 py-6 rounded-2xl"
                                style={{
                                    background: "var(--glass-bg)",
                                    borderColor: "var(--glass-border)",
                                    backdropFilter: "blur(20px)",
                                    border: "1px solid var(--glass-border)",
                                }}
                            >
                                <span className="text-4xl font-heading font-bold text-primary">5+</span>
                                <span className="block text-sm text-muted-foreground">Years Experience</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section
                    ref={statsSection.ref}
                    className={`container mx-auto px-4 mb-32 transition-all duration-1000 ${statsSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
                        }`}
                >
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className="text-center p-8 rounded-2xl bg-secondary/30 border border-border transition-all duration-500"
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <stat.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                                <span className="text-4xl font-heading font-bold text-foreground">{stat.value}</span>
                                <p className="text-muted-foreground mt-2">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Team */}
                <section
                    ref={teamSection.ref}
                    className={`container mx-auto px-4 mb-32 transition-all duration-1000 ${teamSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
                        }`}
                >
                    <div className="text-center mb-16 space-y-4">
                        <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
                            Our Team
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
                            Meet the <span className="text-primary">Experts</span>
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {teamMembers.map((member, index) => (
                            <div
                                key={member.name}
                                className="group p-6 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-all duration-500"
                                style={{ transitionDelay: `${index * 100}ms` }}
                            >
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                    <Users className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="font-heading font-bold text-foreground text-lg">{member.name}</h3>
                                <p className="text-primary text-sm mb-2">{member.role}</p>
                                <p className="text-muted-foreground text-sm">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Information */}
                <section className="container mx-auto px-4 mb-32">
                    <div className="bg-secondary/20 rounded-[2.5rem] p-8 md:p-12 border border-border/50 backdrop-blur-sm">
                        <div className="text-center mb-12">
                            <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
                                Get In Touch
                            </span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mt-2">
                                Contact <span className="text-primary">Information</span>
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground mb-1">Email Us</h3>
                                    <a href="mailto:sandeep3d.studio@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                        sandeep3d.studio@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground mb-1">Call Us</h3>
                                    <a href="tel:7048917199" className="text-muted-foreground hover:text-primary transition-colors">
                                        +91 7048917199
                                    </a>
                                </div>
                            </div>

                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground mb-1">Visit Us</h3>
                                    <p className="text-muted-foreground max-w-[200px]">
                                        B163, sec63A, Noida, Gautam Buddha Nagar, UP, 201309
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-medium text-foreground mb-1">Working Hours</h3>
                                    <p className="text-muted-foreground">
                                        Mon to Sat:<br />10am to 5pm
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="container mx-auto px-4">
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
                                Let's Work Together
                            </h2>
                            <p className="text-primary-foreground/80 text-lg">
                                Ready to transform your architectural vision into reality?
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button
                                    size="lg"
                                    className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
                                    onClick={() => navigate('/contact')}
                                >
                                    Get a Quote
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8"
                                    onClick={() => navigate('/portfolio')}
                                >
                                    View Portfolio
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default AboutPage;
