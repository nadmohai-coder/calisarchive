import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The Glow Serum is absolutely incredible! My skin has never looked better. Cali really knows her products.",
    name: "Sofia Martinez",
    role: "Verified Buyer",
    avatar: "SM",
  },
  {
    quote: "I've tried so many lip products but the Soft Matte Kit is hands down my favorite. Perfect everyday colors!",
    name: "Amelia Chen",
    role: "Verified Buyer",
    avatar: "AC",
  },
  {
    quote: "Everything I've bought from Cali's recommendations has been amazing. She's my go-to for beauty advice now.",
    name: "Isabella Rose",
    role: "Verified Buyer",
    avatar: "IR",
  },
];

const Testimonials = () => {
  return (
    <section id="stories" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">
            Customer Reviews
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mt-4 mb-6 text-foreground">
            What Our <span className="italic text-gradient">Community</span> Says
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Real reviews from real customers who love their Cali's Archive finds.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative group"
            >
              <div className="p-8 bg-card rounded-2xl border border-border/50 h-full flex flex-col transition-all duration-500 hover:shadow-elegant hover:border-primary/20">
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-rose/50 mb-6" />
                
                {/* Quote */}
                <p className="text-foreground text-lg leading-relaxed flex-grow mb-8 font-medium">
                  "{testimonial.quote}"
                </p>
                
                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary font-medium">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
