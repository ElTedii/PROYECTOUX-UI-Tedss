import { Link } from "react-router";
import { ArrowLeft, Users, Clock, Award } from "lucide-react";

export function Painting() {
  const highlights = [
    { icon: Users, label: "15 estudiantes por año", description: "Grupos reducidos para atención personalizada" },
    { icon: Clock, label: "Acceso 24/7", description: "Estudios disponibles todo el tiempo" },
    { icon: Award, label: "Exhibiciones anuales", description: "Muestra tu trabajo al público" }
  ];

  const courses = [
    "Técnicas de Óleo y Acrílico",
    "Pintura Abstracta Contemporánea",
    "Teoría del Color Avanzada",
    "Materiales y Experimentación",
    "Crítica y Análisis de Obra",
    "Historia de la Pintura Moderna"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        <Link 
          to="/directorio"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a Departamentos
        </Link>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
              Pintura
            </h1>
            <div className="w-24 h-1 bg-foreground mb-8" />
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light mb-8">
              Desarrolla tu voz artística única a través de la exploración profunda de técnicas tradicionales y contemporáneas en un ambiente que fomenta la experimentación constante.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nuestro programa de pintura combina rigor técnico con libertad creativa, permitiéndote explorar desde los fundamentos clásicos hasta las prácticas más vanguardistas del arte contemporáneo.
            </p>
          </div>
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img
              src="https://images.unsplash.com/photo-1720217260759-cafa6de4e46b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMGFydGlzdCUyMGNhbnZhcyUyMHN0dWRpb3xlbnwxfHx8fDE3NzYzMTc2NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Estudio de Pintura"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {highlights.map((item, index) => (
            <div key={index} className="border border-border p-8">
              <item.icon className="w-10 h-10 text-foreground mb-6" />
              <h3 className="text-2xl mb-3 text-foreground">{item.label}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <h2 className="text-4xl md:text-5xl mb-8 tracking-tight text-foreground">
          Cursos Principales
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course, index) => (
            <div 
              key={index}
              className="flex items-start gap-4 p-6 border border-border hover:border-foreground transition-colors"
            >
              <div className="w-2 h-2 bg-foreground mt-2 flex-shrink-0" />
              <span className="text-lg text-foreground">{course}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
