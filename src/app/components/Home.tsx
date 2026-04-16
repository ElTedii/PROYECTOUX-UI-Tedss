import * as React from 'react';
import { Link } from "react-router";
import { ArrowRight, Calendar } from "lucide-react";

export function Home() {
  const news = [
    {
      id: 1,
      title: "Exhibición de Primavera 2026",
      description: "Trabajos destacados de estudiantes de último año",
      image: "https://images.unsplash.com/photo-1761403757058-e3c95b662a89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwbW9kZXJuJTIwZXhoaWJpdGlvbnxlbnwxfHx8fDE3NzE1NDQ1Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "12 de Marzo, 2026"
    },
    {
      id: 2,
      title: "Conferencia: Arte Contemporáneo",
      description: "Con la artista María Sánchez",
      image: "https://images.unsplash.com/photo-1723242017405-5018aa65ddad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnQlMjBpbnN0YWxsYXRpb258ZW58MXx8fHwxNzcxNTU4NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "18 de Marzo, 2026"
    },
    {
      id: 3,
      title: "Jornada de Puertas Abiertas",
      description: "Recorre nuestros estudios y talleres",
      image: "https://images.unsplash.com/photo-1693682933376-1f71b6206483?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBleGhpYml0aW9uJTIwb3BlbmluZyUyMHBlb3BsZXxlbnwxfHx8fDE3NzE2MjUzMDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "25 de Marzo, 2026"
    },
    {
      id: 4,
      title: "Workshop de Fotografía",
      description: "Técnicas avanzadas de iluminación",
      image: "https://images.unsplash.com/photo-1758522275125-d97ae32bd031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBzdHVkZW50JTIwd29ya2luZyUyMGNyZWF0aXZlfGVufDF8fHx8MTc3MTYyNTMwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      date: "2 de Abril, 2026"
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1628586431263-44040b966252?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGluZyUyMHN0dWRpbyUyMGFydGlzdGljJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTYyNTMwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Yale School of Art Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 tracking-tight">
            Crea tu
            <br />
            Futuro Artístico
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 font-light">
            Descubre una educación artística de excelencia
          </p>
          <Link
            to="/directorio"
            className="inline-flex items-center gap-3 bg-white dark:bg-foreground text-black dark:text-background px-10 py-5 hover:opacity-90 transition-opacity group"
          >
            <span className="text-lg tracking-wide">Explorar Programas</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* News Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4 tracking-tight text-foreground">Noticias</h2>
          <div className="w-24 h-1 bg-foreground" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {news.map((item) => (
            <article
              key={item.id}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden mb-6 bg-muted">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-start gap-3 mb-3">
                <Calendar className="w-4 h-4 text-muted-foreground mt-1 flex-shrink-0" />
                <time className="text-sm text-muted-foreground tracking-wide">
                  {item.date}
                </time>
              </div>
              <h3 className="text-2xl mb-2 text-foreground group-hover:text-muted-foreground transition-colors">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}