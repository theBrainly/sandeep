import { useEffect, useRef } from "react";
import anime from "animejs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Clock, ArrowRight, Send } from "lucide-react";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Please enter a valid phone number"),
    projectType: z.string().min(1, "Please select a project type"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

const projectTypes = [
    "3D Exterior Design",
    "3D Interior Design",
    "3D Walkthrough Animation",
    "3D Floor Plans",
    "Virtual Reality Tours",
    "Other",
];

const contactInfo = [
    { icon: Mail, label: "Email", value: "info@sandeep3d.com" },
    { icon: Phone, label: "Phone", value: "+91 98765 43210" },
    { icon: MapPin, label: "Location", value: "New Delhi, India" },
    { icon: Clock, label: "Hours", value: "Mon - Sat: 9AM - 6PM" },
];

const ContactPage = () => {
    const formRef = useRef<HTMLFormElement>(null);

    const form = useForm<FormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            projectType: "",
            message: "",
        },
    });

    useEffect(() => {
        if (!formRef.current) return;

        anime({
            targets: formRef.current.querySelectorAll('.form-item-animate'),
            translateY: [20, 0],
            opacity: [0, 1],
            delay: anime.stagger(100),
            easing: 'easeOutQuad',
            duration: 800
        });
    }, []);

    const onSubmit = (data: FormData) => {
        console.log("Form submitted:", data);
        toast.success("Thank you! We'll get back to you within 24 hours.");
        form.reset();
    };

    return (
        <div className="min-h-screen bg-background relative">
            {/* Dot Grid Background */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{
                    backgroundImage: `radial - gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)`,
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
                        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-xs font-medium tracking-widest uppercase text-muted-foreground border border-border">
                            Contact Us
                        </span>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1]">
                            Let's Start
                            <span className="block text-primary">Your Project</span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                            Ready to transform your vision into reality?
                            Get in touch for a free consultation.
                        </p>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-5 gap-12">
                        {/* Form */}
                        <div className="lg:col-span-3">
                            <div
                                className="p-8 md:p-10 rounded-[2rem] border"
                                style={{
                                    background: "var(--glass-bg)",
                                    borderColor: "var(--glass-border)",
                                }}
                            >
                                <div className="mb-8">
                                    <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                                        Request a Quote
                                    </h2>
                                    <p className="text-muted-foreground">
                                        Fill out the form and we'll get back to you within 24 hours.
                                    </p>
                                </div>

                                <Form {...form}>
                                    <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <FormField
                                                control={form.control}
                                                name="name"
                                                render={({ field }) => (
                                                    <FormItem className="form-item-animate">
                                                        <FormLabel className="text-foreground">Full Name</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="John Doe"
                                                                className="rounded-xl bg-secondary border-border focus:border-primary"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="email"
                                                render={({ field }) => (
                                                    <FormItem className="form-item-animate">
                                                        <FormLabel className="text-foreground">Email</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type="email"
                                                                placeholder="john@example.com"
                                                                className="rounded-xl bg-secondary border-border focus:border-primary"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <FormField
                                                control={form.control}
                                                name="phone"
                                                render={({ field }) => (
                                                    <FormItem className="form-item-animate">
                                                        <FormLabel className="text-foreground">Phone</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                placeholder="+91 98765 43210"
                                                                className="rounded-xl bg-secondary border-border focus:border-primary"
                                                                {...field}
                                                            />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="projectType"
                                                render={({ field }) => (
                                                    <FormItem className="form-item-animate">
                                                        <FormLabel className="text-foreground">Service</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger className="rounded-xl bg-secondary border-border">
                                                                    <SelectValue placeholder="Select a service" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {projectTypes.map((type) => (
                                                                    <SelectItem key={type} value={type}>
                                                                        {type}
                                                                    </SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={form.control}
                                            name="message"
                                            render={({ field }) => (
                                                <FormItem className="form-item-animate">
                                                    <FormLabel className="text-foreground">Project Details</FormLabel>
                                                    <FormControl>
                                                        <Textarea
                                                            placeholder="Tell us about your project..."
                                                            className="min-h-[150px] resize-none rounded-xl bg-secondary border-border focus:border-primary"
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="form-item-animate">
                                            <Button type="submit" size="lg" className="w-full sm:w-auto rounded-full px-8">
                                                Send Message
                                                <Send className="w-4 h-4 ml-2" />
                                            </Button>
                                        </div>
                                    </form>
                                </Form>
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Info Card */}
                            <div
                                className="p-8 rounded-[2rem] border"
                                style={{
                                    background: "var(--glass-bg)",
                                    borderColor: "var(--glass-border)",
                                }}
                            >
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
                                    Get in Touch
                                </h2>
                                <div className="space-y-6">
                                    {contactInfo.map((item) => (
                                        <div key={item.label} className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                                <item.icon className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">{item.label}</p>
                                                <p className="text-foreground font-medium">{item.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Contact CTA */}
                            <div
                                className="p-8 rounded-[2rem] bg-gradient-to-br from-primary to-primary/80"
                            >
                                <div
                                    className="absolute inset-0 opacity-10 rounded-[2rem]"
                                    style={{
                                        backgroundImage: `radial - gradient(circle, white 1px, transparent 1px)`,
                                        backgroundSize: "20px 20px",
                                    }}
                                />
                                <h3 className="font-heading text-xl font-bold text-primary-foreground mb-3">
                                    Quick Response
                                </h3>
                                <p className="text-primary-foreground/80 mb-6">
                                    Need an urgent quote? Call us directly for immediate assistance.
                                </p>
                                <Button
                                    variant="outline"
                                    className="rounded-full border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                                >
                                    <Phone className="w-4 h-4 mr-2" />
                                    +91 98765 43210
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

export default ContactPage;
