import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const benefits = [
  "Photorealistic Quality",
  "Fast Turnaround",
  "100+ Clients",
  "10+ Years Experience",
];

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary to-primary/80 p-12 md:p-16 lg:p-20">
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground leading-tight">
                Why Choose
                <br />
                Sandeep 3D?
              </h2>
              <p className="text-primary-foreground/80 text-lg max-w-md">
                We push boundaries in architectural visualization. Our commitment to excellence has earned us a trusted reputation across India.
              </p>

              {/* Benefits */}
              <div className="grid grid-cols-2 gap-3">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2 text-primary-foreground/90">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
              <Button
                size="lg"
                className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
                onClick={() => navigate('/contact')}
              >
                Get Started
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
      </div>
    </section>
  );
};

export default CTASection;
