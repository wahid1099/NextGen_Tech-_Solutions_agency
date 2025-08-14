import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, User, Tag } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Future of AI in Business: Trends and Predictions for 2024",
    excerpt: "Explore how artificial intelligence is reshaping business operations and what emerging trends to watch for in the coming year.",
    author: "Sarah Johnson",
    date: "Dec 15, 2023",
    readTime: "8 min read",
    category: "Artificial Intelligence",
    image: "bg-gradient-to-br from-blue-500 to-purple-600",
    featured: true
  },
  {
    id: 2,
    title: "IoT Security Best Practices: Protecting Your Connected Devices",
    excerpt: "Essential security measures and protocols to keep your IoT infrastructure safe from cyber threats and vulnerabilities.",
    author: "Michael Chen",
    date: "Dec 12, 2023",
    readTime: "6 min read",
    category: "IoT Development",
    image: "bg-gradient-to-br from-green-500 to-teal-600",
    featured: false
  },
  {
    id: 3,
    title: "DevOps Automation: Streamlining Your Development Pipeline",
    excerpt: "Learn how to implement effective CI/CD pipelines and automation strategies to accelerate your development process.",
    author: "David Rodriguez",
    date: "Dec 10, 2023",
    readTime: "10 min read",
    category: "DevOps",
    image: "bg-gradient-to-br from-orange-500 to-red-600",
    featured: false
  },
  {
    id: 4,
    title: "Mobile App Development Trends: What's Next in 2024",
    excerpt: "Discover the latest trends in mobile development, from AI integration to cross-platform solutions.",
    author: "Emily Wang",
    date: "Dec 8, 2023",
    readTime: "7 min read",
    category: "Mobile Development",
    image: "bg-gradient-to-br from-pink-500 to-rose-600",
    featured: false
  },
  {
    id: 5,
    title: "Building Scalable Web Applications with Modern Architecture",
    excerpt: "Best practices for designing and implementing scalable web applications using microservices and cloud technologies.",
    author: "Alex Thompson",
    date: "Dec 5, 2023",
    readTime: "12 min read",
    category: "Web Development",
    image: "bg-gradient-to-br from-indigo-500 to-blue-600",
    featured: false
  },
  {
    id: 6,
    title: "CRM Implementation Success: Lessons from Real Projects",
    excerpt: "Real-world insights and lessons learned from successful CRM implementations across different industries.",
    author: "Lisa Chen",
    date: "Dec 3, 2023",
    readTime: "9 min read",
    category: "CRM Solutions",
    image: "bg-gradient-to-br from-purple-500 to-pink-600",
    featured: false
  }
];

const Blog = () => {
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Latest <span className="gradient-text">Insights</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay ahead of the curve with our expert insights on technology trends, 
            best practices, and innovative solutions.
          </p>
        </div>

        {/* Featured Article */}
        {featuredPost && (
          <div className="mb-16 fade-in-up">
            <div className="glass-card rounded-3xl overflow-hidden hover-glow group cursor-pointer">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className={`h-64 lg:h-full ${featuredPost.image} relative overflow-hidden`}>
                  <div className="absolute top-6 left-6">
                    <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4" />
                      <span>{featuredPost.category}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {featuredPost.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{featuredPost.author}</div>
                        <div className="text-sm text-muted-foreground">Senior Developer</div>
                      </div>
                    </div>

                    <Button variant="ghost" className="group-hover:text-primary transition-colors">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {regularPosts.slice(0, 6).map((post, index) => (
            <article 
              key={post.id}
              className="glass-card rounded-2xl overflow-hidden hover-glow group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Post Image */}
              <div className={`h-48 ${post.image} relative overflow-hidden`}>
                <div className="absolute top-4 left-4">
                  <div className="bg-background/90 text-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              </div>

              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-semibold text-xs">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm text-muted-foreground">{post.author}</span>
                  </div>

                  <Button variant="ghost" size="sm" className="text-xs group-hover:text-primary transition-colors">
                    Read
                    <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center glass-card p-12 rounded-3xl">
          <h3 className="text-3xl font-bold mb-4">
            Want to Stay Informed?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and never miss our latest insights, 
            tutorials, and industry updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-primary outline-none"
            />
            <Button variant="cta" className="px-8">
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;