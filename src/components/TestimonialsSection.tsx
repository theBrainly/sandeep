import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "We've been doing business with Sandeep 3D for several years now. They are the best in their domain and I would recommend them to anyone who needs this kind of service.",
    author: "T. Singh",
    role: "Real Estate Developer",
  },
  {
    quote: "Sandeep 3D is one of the most valuable parts of my design business. They bring my presentations to another level of excellence. Dependable, affordable, and always on trend.",
    author: "Heather Nicole",
    role: "Interior Designer",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Client <span className="text-primary">Stories</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="relative p-8 rounded-2xl bg-secondary/30 border border-border"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                  <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              {/* Quote Text */}
              <p className="text-muted-foreground leading-relaxed mt-6 mb-8 text-lg">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-heading font-bold text-lg">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-heading font-bold text-foreground">
                    {testimonial.author}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
