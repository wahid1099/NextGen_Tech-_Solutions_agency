import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { useState } from "react";
import iot from "../assets/iot.jpg";
const projects = [
  {
    id: 1,
    title: "Smart Home IoT Platform",
    category: "IoT Development",
    description:
      "Comprehensive smart home automation system with AI-powered energy optimization and seamless device integration.",
    technologies: ["React", "Node.js", "IoT", "AI/ML"],
    image: iot,
    featured: true,
  },
  {
    id: 2,
    title: "AI-Powered Analytics Dashboard",
    category: "Artificial Intelligence",
    description:
      "Real-time analytics platform with predictive modeling and machine learning insights for business intelligence.",
    technologies: ["Python", "TensorFlow", "React", "AWS"],
    image: "bg-gradient-to-br from-green-400 to-blue-600",
    featured: true,
  },
  {
    id: 3,
    title: "E-Commerce Mobile App",
    category: "Mobile Development",
    description:
      "Feature-rich shopping application with AR try-on capabilities and personalized recommendations.",
    technologies: ["React Native", "Node.js", "MongoDB", "AR"],
    image: "bg-gradient-to-br from-pink-400 to-red-600",
    featured: false,
  },
  {
    id: 4,
    title: "Enterprise CRM Solution",
    category: "Web Development",
    description:
      "Scalable customer relationship management system with advanced automation and reporting features.",
    technologies: ["Vue.js", "Laravel", "PostgreSQL", "Docker"],
    image: "bg-gradient-to-br from-indigo-400 to-purple-600",
    featured: false,
  },
  {
    id: 5,
    title: "Healthcare Management System",
    category: "Full-Stack Development",
    description:
      "Comprehensive healthcare platform with telemedicine capabilities and patient data management.",
    technologies: ["Next.js", "Express", "MongoDB", "WebRTC"],
    image: "bg-gradient-to-br from-teal-400 to-green-600",
    featured: false,
  },
  {
    id: 6,
    title: "Financial Trading Platform",
    category: "Fintech",
    description:
      "Real-time trading platform with algorithmic trading capabilities and advanced risk management.",
    technologies: ["React", "Python", "WebSocket", "Redis"],
    image: "bg-gradient-to-br from-yellow-400 to-orange-600",
    featured: false,
  },
];

const categories = [
  "All",
  "IoT Development",
  "Artificial Intelligence",
  "Mobile Development",
  "Web Development",
  "Fintech",
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our diverse range of successful projects that showcase our
            expertise across different industries and technologies.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="transition-all duration-300"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group cursor-pointer ${
                project.featured ? "lg:col-span-2" : ""
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="glass-card rounded-2xl overflow-hidden hover-glow">
                {/* Project Image/Preview */}
                <div
                  className={`h-64 ${
                    project.featured ? "lg:h-80" : ""
                  } relative overflow-hidden`}
                  style={{
                    backgroundImage:
                      typeof project.image === "string" &&
                      project.image.startsWith("bg-")
                        ? undefined
                        : `url(${project.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  {typeof project.image === "string" &&
                    project.image.startsWith("bg-") && (
                      <div className={`absolute inset-0 ${project.image}`} />
                    )}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-4">
                      <Button variant="glass" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Live Demo
                      </Button>
                      <Button variant="glass" size="sm">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </Button>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-primary/90 text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="group-hover:text-primary transition-colors"
                  >
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center glass-card p-12 rounded-3xl">
          <h3 className="text-3xl font-bold mb-4">Have a Project in Mind?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's collaborate to bring your vision to life. Our team is ready to
            tackle your next challenge with innovative solutions.
          </p>
          <Button variant="cta" size="lg" className="text-lg px-8 py-4">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
