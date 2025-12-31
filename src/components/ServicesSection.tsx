import { useNavigate } from "react-router-dom";
import { Home, Sofa, Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import projectExterior1 from "@/assets/project-exterior-1.jpg";
import projectInterior1 from "@/assets/project-interior-1.jpg";
import projectWalkthrough1 from "@/assets/project-walkthrough-1.jpg";

const services = [
  {
    icon: Home,
    title: "3D Exterior",
    subtitle: "Visualization",
    description: "Stunning exterior rendering with precise detailing, realistic lighting, and exceptional visual appeal.",
    image: projectExterior1,
  },
  {
    icon: Sofa,
    title: "3D Interior",
    subtitle: "Design",
    description: "Interior designing services that help clients visualize spaces with premium materials and lighting.",
    image: projectInterior1,
  },
  {
    icon: Video,
    title: "3D Walkthrough",
    subtitle: "Animation",
    description: "Navigate through a 3D environment with our cutting-edge cinematic visualization.",
    image: projectWalkthrough1,
  },
];

const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
            What We Do
          </span>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive 3D visualization that brings your architectural visions to reality.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => navigate('/services')}
            >
              {/* Background Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center backdrop-blur-sm">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-primary text-sm">{service.subtitle}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="rounded-full px-8"
            onClick={() => navigate('/services')}
          >
            View All Services
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
