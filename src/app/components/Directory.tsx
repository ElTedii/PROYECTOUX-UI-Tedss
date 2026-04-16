import { Paintbrush, Layers, Camera, Box } from "lucide-react";
import { Link } from "react-router";

export function Directory() {
  const departments = [
    {
      id: 1,
      name: "Pintura",
      description: "Explora técnicas tradicionales y contemporáneas en un ambiente de experimentación constante.",
      icon: Paintbrush,
      image: "https://images.unsplash.com/photo-1628586431263-44040b966252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMHN0dWRpbyUyMGFydGlzdGljJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTYyNTMwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/directorio/pintura"
    },
    {
      id: 2,
      name: "Diseño Gráfico",
      description: "Desarrolla tu visión creativa con herramientas digitales y metodologías de diseño actuales.",
      icon: Layers,
      image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTU4MTI1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/directorio/diseno-grafico"
    },
    {
      id: 3,
      name: "Fotografía",
      description: "Domina el lenguaje visual a través de la lente, desde lo analógico hasta lo digital.",
      icon: Camera,
      image: "https://images.unsplash.com/photo-1643473165319-91f77f5f2b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGRhcmslMjByb29tJTIwY2FtZXJhfGVufDF8fHx8MTc3MTYyNTMwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/directorio/fotografia"
    },
    {
      id: 4,
      name: "Escultura",
      description: "Trabaja con diversos materiales y técnicas para crear obras tridimensionales impactantes.",
      icon: Box,
      image: "https://images.unsplash.com/photo-1759150467548-5a97257e583a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjBzdHVkaW8lMjBhcnR8ZW58MXx8fHwxNzcxNTI2MDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      link: "/directorio/escultura"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Departamentos
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Descubre nuestros programas especializados y encuentra el camino que mejor se adapte a tu visión artística.
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {departments.map((dept) => (
            <Link
              key={dept.id}
              to={dept.link}
              className="group cursor-pointer bg-card border border-border hover:border-foreground transition-all duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={dept.image}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-foreground group-hover:opacity-80 transition-opacity">
                    <dept.icon className="w-6 h-6 text-background" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-3xl lg:text-4xl mb-2 tracking-tight text-foreground">
                      {dept.name}
                    </h2>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {dept.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}