import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ArrowRight, X } from "lucide-react";
import projectExterior1 from "@/assets/project-exterior-1.jpg";
import projectExterior2 from "@/assets/project-exterior-2.jpg";
import projectInterior1 from "@/assets/project-interior-1.jpg";
import projectInterior2 from "@/assets/project-interior-2.jpg";
import projectWalkthrough1 from "@/assets/project-walkthrough-1.jpg";
import heroBg from "@/assets/hero-bg.jpg";

const projects = [
  { image: projectExterior1, category: "Exterior", title: "Modern Residence" },
  { image: projectInterior1, category: "Interior", title: "Luxury Living Room" },
  { image: projectWalkthrough1, category: "Walkthrough", title: "Villa Project" },
  { image: projectExterior2, category: "Exterior", title: "Apartment Complex" },
  { image: projectInterior2, category: "Interior", title: "Master Bedroom" },
  { image: heroBg, category: "Exterior", title: "Evening Render" },
];

const PortfolioSection = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-secondary/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-medium text-primary/60 tracking-[0.3em] uppercase">
            Portfolio
          </span>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
            Recent <span className="text-primary">Work</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our stunning 3D architectural visualizations and renderings.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={`${project.title}-${index}`}
              className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3]"
              onClick={() => setSelectedProject(project)}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium mb-2">
                  {project.category}
                </span>
                <h3 className="text-foreground font-heading font-bold text-lg">
                  {project.title}
                </h3>
              </div>

              {/* Border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/30 transition-colors duration-500" />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="rounded-full px-8"
            onClick={() => navigate('/portfolio')}
          >
            View All Projects
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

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
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PortfolioSection;
