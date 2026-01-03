import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Sofa, Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { staggerContainer, staggerItem } from "@/lib/animations";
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
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
            What We Do
          </span>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Our <span className="text-primary">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive 3D visualization that brings your architectural visions to reality.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => navigate('/services')}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Background Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center backdrop-blur-sm"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <service.icon className="w-6 h-6 text-primary" />
                </motion.div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-primary text-sm">{service.subtitle}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
                <motion.div
                  className="flex items-center gap-2 text-primary text-sm font-medium"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ x: 5 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">Learn More</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="outline"
              className="rounded-full px-8"
              onClick={() => navigate('/services')}
            >
              View All Services
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
