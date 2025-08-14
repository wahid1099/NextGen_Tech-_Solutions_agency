import { Button } from "@/components/ui/button";
import { 
  Cpu, 
  Brain, 
  Globe, 
  Smartphone, 
  Users, 
  Settings, 
  Palette, 
  TrendingUp,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Cpu,
    title: "IoT Development",
    description: "Smart devices, automation solutions, and connected ecosystems that transform your business operations.",
    features: ["Smart Sensors", "Edge Computing", "Cloud Integration"]
  },
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "ML models, predictive analytics, and intelligent automation to drive data-driven decisions.",
    features: ["Machine Learning", "Predictive Analytics", "Computer Vision"]
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Responsive websites, progressive web apps, and robust web solutions built with modern technologies.",
    features: ["React/Next.js", "Full-Stack Development", "API Integration"]
  },
  {
    icon: Smartphone,
    title: "Android Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["Native Development", "Cross-Platform", "App Store Optimization"]
  },
  {
    icon: Users,
    title: "CRM Solutions",
    description: "Customer relationship management systems that streamline your business processes and boost sales.",
    features: ["Custom CRM", "Sales Automation", "Customer Analytics"]
  },
  {
    icon: Settings,
    title: "DevOps Services",
    description: "CI/CD pipelines, cloud integration, and automation that accelerate your development lifecycle.",
    features: ["CI/CD Pipeline", "Cloud Migration", "Infrastructure as Code"]
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "User-centered design solutions that create intuitive and engaging digital experiences.",
    features: ["Design Systems", "User Research", "Prototyping"]
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Strategic digital marketing campaigns that drive growth and maximize your online presence.",
    features: ["SEO Optimization", "Social Media", "Analytics & Reporting"]
  }
];

const Services = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive digital solutions tailored to your business needs. From concept to deployment, 
            we deliver excellence at every step.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="glass-card p-8 rounded-2xl hover-glow group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                    {feature}
                  </div>
                ))}
              </div>

              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full group-hover:bg-primary/10 group-hover:text-primary transition-colors"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center glass-card p-12 rounded-3xl">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss your project and explore how our expertise can drive your success.
          </p>
          <Button variant="cta" size="lg" className="text-lg px-8 py-4">
            Get Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;