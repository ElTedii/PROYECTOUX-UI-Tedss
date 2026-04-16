import { Award, Users, Globe, BookOpen } from "lucide-react";

export function About() {
  const stats = [
    { icon: Award, value: "150+", label: "Años de excelencia" },
    { icon: Users, value: "500+", label: "Estudiantes activos" },
    { icon: Globe, value: "40+", label: "Países representados" },
    { icon: BookOpen, value: "100+", label: "Cursos ofrecidos" }
  ];

  const values = [
    {
      title: "Excelencia Artística",
      description: "Fomentamos los más altos estándares de creatividad y técnica en todas las disciplinas artísticas."
    },
    {
      title: "Comunidad Inclusiva",
      description: "Celebramos la diversidad de perspectivas y experiencias que enriquecen nuestro ambiente creativo."
    },
    {
      title: "Innovación Continua",
      description: "Exploramos constantemente nuevas formas de expresión artística y métodos de enseñanza."
    },
    {
      title: "Impacto Social",
      description: "Creemos en el poder del arte para transformar comunidades y generar cambio positivo."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Acerca de
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Una tradición de excelencia artística que define el futuro del arte contemporáneo.
          </p>
        </div>
      </section>

      {/* Image Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="aspect-[21/9] overflow-hidden bg-muted">
          <img
            src="https://images.unsplash.com/photo-1714765761465-e7a4974fa05b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzYzMTc2NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Yale School of Art Building"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-10 h-10 text-foreground mx-auto mb-4" />
              <div className="text-4xl lg:text-5xl mb-2 text-foreground tracking-tight">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl mb-6 tracking-tight text-foreground">
              Nuestra Misión
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              La Yale School of Art se dedica a formar artistas visuales excepcionales que contribuyan de manera significativa al campo del arte contemporáneo. Ofrecemos una educación rigurosa que combina tradición e innovación, fomentando el desarrollo de voces artísticas únicas.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nuestro enfoque pedagógico enfatiza la experimentación crítica, el diálogo intelectual y el compromiso con la comunidad artística global. Creemos que el arte tiene el poder de transformar perspectivas, desafiar normas y crear nuevas posibilidades.
            </p>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl mb-6 tracking-tight text-foreground">
              Nuestra Historia
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Fundada en el siglo XIX, la Yale School of Art ha sido pionera en la educación artística estadounidense. Durante más de 150 años, hemos mantenido nuestro compromiso con la excelencia artística y la innovación pedagógica.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nuestros egresados han dejado una huella indeleble en el mundo del arte, desde movimientos vanguardistas hasta prácticas contemporáneas que definen el presente y el futuro del arte visual.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <h2 className="text-4xl md:text-5xl mb-12 tracking-tight text-foreground">
          Nuestros Valores
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div key={index} className="border border-border p-8 lg:p-12">
              <h3 className="text-2xl mb-4 text-foreground">{value.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
