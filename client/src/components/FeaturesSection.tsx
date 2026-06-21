import { Zap, Shield, Wind } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Velocidade Extrema",
      description:
        "Tecnologia de peso mínimo para sprints rápidos e movimentos explosivos no campo",
    },
    {
      icon: Shield,
      title: "Controle Preciso",
      description:
        "Superfície de toque otimizada para máximo controle da bola em qualquer condição",
    },
    {
      icon: Wind,
      title: "Conforto Respirável",
      description:
        "Materiais de última geração que mantêm os pés frescos durante toda a partida",
    },
  ];

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tecnologia de Elite
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cada detalhe foi cuidadosamente projetado para oferecer performance
            excepcional
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-card rounded-lg border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div className="mb-6 inline-block p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-8 h-8 text-accent" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
