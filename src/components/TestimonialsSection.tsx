import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const testimonials = [
  {
    quote: "We've been doing business with Sandeep 3D for several years now. They are the best in their domain and I would recommend them to anyone who needs this kind of service.",
    author: "Ramyatan Pandit",
    role: "Proprietor, Sandeep Construction",
  },
  {
    quote: "Sandeep 3D is one of the most valuable parts of my design business. They bring my presentations to another level of excellence. Dependable, affordable, and always on trend.",
    author: "Ar. Avinash Shinde",
    role: "Founder, Spacescape",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32">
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
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Client <span className="text-primary">Stories</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              variants={staggerItem}
              className="relative p-8 rounded-2xl bg-secondary/30 border border-border"
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Quote Icon */}
              <motion.div
                className="absolute -top-4 left-8"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 300 }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
              </motion.div>

              {/* Quote Text */}
              <p className="text-muted-foreground leading-relaxed mt-6 mb-8 text-lg">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className="text-primary font-heading font-bold text-lg">
                    {testimonial.author.charAt(0)}
                  </span>
                </motion.div>
                <div>
                  <h4 className="font-heading font-bold text-foreground">
                    {testimonial.author}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
