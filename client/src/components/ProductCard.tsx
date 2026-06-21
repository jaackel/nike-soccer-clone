import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  price?: string;
  badge?: string;
}

export default function ProductCard({
  image,
  title,
  description,
  price,
  badge,
}: ProductCardProps) {
  return (
    <div className="group relative bg-card rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
          {badge}
        </div>
      )}

      {/* Image Container */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-secondary">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-lg font-bold text-foreground mb-2">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {description}
          </p>
        </div>

        {/* Price */}
        {price && (
          <div className="text-2xl font-bold text-accent">
            {price}
          </div>
        )}

        {/* CTA Button */}
        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-200 group/btn">
          <ShoppingBag className="mr-2 group-hover/btn:scale-110 transition-transform" />
          Adicionar ao Carrinho
        </Button>
      </div>
    </div>
  );
}
