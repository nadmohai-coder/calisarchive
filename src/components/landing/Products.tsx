import { ExternalLink, Star } from "lucide-react";

const products = [
  {
    category: "Skincare",
    title: "Glow Serum Collection",
    description: "Vitamin C & Hyaluronic Acid serums for radiant, hydrated skin.",
    price: "$48",
    rating: 4.9,
    link: "#",
    featured: true,
  },
  {
    category: "Makeup",
    title: "Soft Matte Lip Kit",
    description: "Long-lasting, hydrating lip colors in everyday nudes and bold shades.",
    price: "$32",
    rating: 4.8,
    link: "#",
  },
  {
    category: "Haircare",
    title: "Silk Repair Treatment",
    description: "Deep conditioning mask for damaged, dry, or color-treated hair.",
    price: "$28",
    rating: 4.7,
    link: "#",
  },
  {
    category: "Fragrance",
    title: "Signature Scent Duo",
    description: "Light floral for day, warm vanilla for evening. Travel-size included.",
    price: "$65",
    rating: 4.9,
    link: "#",
  },
  {
    category: "Wellness",
    title: "Beauty Sleep Essentials",
    description: "Silk pillowcase, lavender mist, and overnight lip mask bundle.",
    price: "$55",
    rating: 4.8,
    link: "#",
  },
  {
    category: "Lifestyle",
    title: "Self-Care Journal Set",
    description: "Guided journal with affirmations and gratitude prompts for daily reflection.",
    price: "$24",
    rating: 4.6,
    link: "#",
  },
];

const Products = () => {
  return (
    <section id="products" className="py-24 md:py-32 bg-warm">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">
            Shop the Collection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-semibold mt-4 mb-6 text-foreground">
            Cali's <span className="italic text-gradient">Favorites</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Handpicked beauty and lifestyle products I personally use and love. 
            Each item has been tested and approved for quality and effectiveness.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <a
              key={product.title}
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative p-8 bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-elegant hover:-translate-y-1 block ${
                product.featured ? "ring-2 ring-primary/20" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {product.featured && (
                <span className="absolute -top-3 left-6 px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  Best Seller
                </span>
              )}
              
              {/* Category Tag */}
              <span className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-medium rounded-full mb-4">
                {product.category}
              </span>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="text-sm font-medium text-foreground">{product.rating}</span>
              </div>

              <h3 className="text-xl font-serif font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                {product.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Price & Link */}
              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <span className="text-lg font-semibold text-foreground">{product.price}</span>
                <span className="flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  Shop Now
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a href="#" className="btn-secondary">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default Products;
