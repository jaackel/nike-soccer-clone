import ProductCard from "./ProductCard";

export default function ProductsSection() {
  const products = [
    {
      id: 1,
      title: "Nike Mercurial Superfly",
      description: "Chuteira para sprints rápidos e movimentos explosivos",
      image:
        "https://d2xsxph8kpxj0f.cloudfront.net/310519663660136846/grRyV9hh5A7j8EwvtVsPAF/nike-mercurial-6sTGpjUDvuwMuuDerKRFwB.webp",
      price: "R$ 899",
      badge: "Rápido",
    },
    {
      id: 2,
      title: "Nike Phantom",
      description: "Controle e precisão em cada toque na bola",
      image:
        "https://d2xsxph8kpxj0f.cloudfront.net/310519663660136846/grRyV9hh5A7j8EwvtVsPAF/nike-phantom-VNm3TcikHyNi2EvCc5TVgy.webp",
      price: "R$ 899",
      badge: "Controle",
    },
    {
      id: 3,
      title: "Nike Soccer Collection",
      description: "Equipamento completo para dominar o campo",
      image:
        "https://d2xsxph8kpxj0f.cloudfront.net/310519663660136846/grRyV9hh5A7j8EwvtVsPAF/nike-soccer-collection-EdKGz6MCegQyyYUgSJMuwN.webp",
      price: "R$ 1.299",
      badge: "Coleção",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Sua Próxima Vitória Começa Aqui
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore nossa coleção de chuteiras e equipamentos de futebol de elite,
            projetados para atletas que buscam excelência em cada movimento.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="animate-in fade-in slide-in-from-bottom-4 duration-700"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <ProductCard
                image={product.image}
                title={product.title}
                description={product.description}
                price={product.price}
                badge={product.badge}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <button className="inline-block px-8 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:bg-accent/90 transition-all duration-200 transform hover:scale-105">
            Ver Todos os Produtos
          </button>
        </div>
      </div>
    </section>
  );
}
