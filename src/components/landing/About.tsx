import { Check } from "lucide-react";

const features = [
  "Personally tested & approved products",
  "Honest reviews with no paid sponsorships",
  "Affordable luxury alternatives",
  "New discoveries every week",
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-secondary overflow-hidden relative">
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              
              {/* Abstract decorative shapes */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-rose/30 rounded-full blur-2xl" />
                  <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent/40 rounded-full blur-2xl" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center px-8">
                    <p className="text-5xl md:text-6xl font-serif font-semibold text-foreground/10">
                      Cali
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 md:right-8 bg-background p-6 rounded-xl shadow-elegant max-w-xs border border-border/50">
              <p className="text-3xl font-serif font-semibold text-foreground mb-1">5+</p>
              <p className="text-muted-foreground">Years curating beauty & lifestyle finds</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">
              About Me
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-semibold mt-4 mb-6 text-foreground">
              Hi, I'm <span className="italic text-gradient">Cali</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Welcome to my archive! I'm a beauty and lifestyle enthusiast who's 
              spent years testing products so you don't have to. From skincare 
              essentials to everyday lifestyle must-haves, I share only what I truly love.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              My mission is simple: help you discover products that work, 
              without the fluff or false promises. Every recommendation here 
              is something I personally use and stand behind.
            </p>

            {/* Features List */}
            <ul className="space-y-4 mb-10">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>

            <a href="#products" className="btn-primary">
              Shop My Favorites
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
