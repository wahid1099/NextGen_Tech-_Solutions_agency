import { Button } from "@/components/ui/button";
import { ArrowRight, Target, Users, Award, Lightbulb } from "lucide-react";

const stats = [
  { icon: Target, label: "Years Experience", value: "8+" },
  { icon: Users, label: "Team Members", value: "25+" },
  { icon: Award, label: "Awards Won", value: "15+" },
  { icon: Lightbulb, label: "Innovations", value: "100+" }
];

const About = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">Our Agency</span>
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              We are a forward-thinking digital agency specializing in cutting-edge technology 
              solutions. Our passion lies in transforming innovative ideas into powerful digital 
              experiences that drive business growth.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Innovation First</h4>
                  <p className="text-muted-foreground">
                    We stay ahead of technology trends to deliver solutions that give you a competitive edge.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Client-Centric Approach</h4>
                  <p className="text-muted-foreground">
                    Your success is our priority. We work closely with you to understand and exceed your expectations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Quality Excellence</h4>
                  <p className="text-muted-foreground">
                    We maintain the highest standards of code quality, security, and performance in every project.
                  </p>
                </div>
              </div>
            </div>

            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              Learn More About Us
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Visual Section */}
          <div className="relative">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label}
                  className="glass-card p-6 rounded-2xl text-center hover-glow"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Team Section */}
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4 text-center">Meet Our Team</h3>
              <p className="text-muted-foreground text-center mb-6">
                Talented professionals united by a passion for innovation and excellence.
              </p>
              
              {/* Team Avatars */}
              <div className="flex justify-center space-x-4 mb-6">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i}
                    className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold hover:scale-110 transition-transform cursor-pointer"
                  >
                    {['JS', 'AM', 'SK', 'LM'][i-1]}
                  </div>
                ))}
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center text-muted-foreground font-semibold">
                  +20
                </div>
              </div>

              <Button variant="outline" className="w-full">
                View All Team Members
              </Button>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-primary/20 rounded-full blur-xl animate-float" />
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-float" style={{ animationDelay: '-1s' }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;