import { Calendar, MapPin, Clock, Users } from "lucide-react";

export function Events() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Exhibición de Primavera 2026",
      date: "12 de Marzo, 2026",
      time: "18:00 - 21:00",
      location: "Galería Principal",
      attendees: "Abierto al público",
      description: "Muestra anual de trabajos destacados de estudiantes de último año. Una celebración de creatividad y talento.",
      image: "https://images.unsplash.com/photo-1540929140372-508d6f9096bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwYXJ0JTIwZ2FsbGVyeSUyMGV4aGliaXRpb258ZW58MXx8fHwxNzc2MzE3NjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Exhibición"
    },
    {
      id: 2,
      title: "Conferencia: Arte Contemporáneo",
      date: "18 de Marzo, 2026",
      time: "17:00 - 19:00",
      location: "Auditorio Yale Arts",
      attendees: "Estudiantes y público general",
      description: "La reconocida artista María Sánchez compartirá su experiencia en el mundo del arte contemporáneo internacional.",
      image: "https://images.unsplash.com/photo-1767330855651-238523c49601?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjB3b3Jrc2hvcCUyMGV2ZW50JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzc2MzE3NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Conferencia"
    },
    {
      id: 3,
      title: "Jornada de Puertas Abiertas",
      date: "25 de Marzo, 2026",
      time: "10:00 - 16:00",
      location: "Todo el campus",
      attendees: "Futuros estudiantes",
      description: "Recorre nuestros estudios, talleres y galerías. Conoce a profesores y estudiantes actuales.",
      image: "https://images.unsplash.com/photo-1714765761465-e7a4974fa05b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcnQlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzYzMTc2NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Open House"
    },
    {
      id: 4,
      title: "Workshop de Fotografía Avanzada",
      date: "2 de Abril, 2026",
      time: "14:00 - 18:00",
      location: "Estudio de Fotografía",
      attendees: "Estudiantes actuales",
      description: "Técnicas avanzadas de iluminación de estudio con el profesor invitado internacional John Masters.",
      image: "https://images.unsplash.com/photo-1710627520222-7de7db838b39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGRhcmtyb29tJTIwZmlsbSUyMGNhbWVyYXxlbnwxfHx8fDE3NzYzMTc2NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Workshop"
    },
    {
      id: 5,
      title: "Simposio de Diseño Gráfico",
      date: "10 de Abril, 2026",
      time: "09:00 - 17:00",
      location: "Centro de Conferencias",
      attendees: "Abierto al público",
      description: "Un día completo explorando las últimas tendencias en diseño gráfico y comunicación visual.",
      image: "https://images.unsplash.com/photo-1632937145991-91620be68319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwd29ya3NwYWNlJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzc2MjAxMDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Simposio"
    },
    {
      id: 6,
      title: "Instalación de Escultura Pública",
      date: "15 de Abril, 2026",
      time: "11:00 - 13:00",
      location: "Jardín de Esculturas",
      attendees: "Comunidad universitaria",
      description: "Inauguración de nueva instalación escultórica creada por estudiantes del programa de Escultura.",
      image: "https://images.unsplash.com/photo-1703294114249-cc61d9e4827e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY3VscHR1cmUlMjB3b3Jrc2hvcCUyMG1ldGFsJTIwY2xheXxlbnwxfHx8fDE3NzYzMTc2NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Inauguración"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Eventos
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Participa en exhibiciones, conferencias, workshops y eventos especiales que enriquecen nuestra comunidad artística.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="space-y-12">
          {upcomingEvents.map((event) => (
            <div 
              key={event.id}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 border border-border hover:border-foreground transition-all duration-300 overflow-hidden"
            >
              {/* Image */}
              <div className="aspect-[16/10] lg:aspect-auto overflow-hidden bg-muted">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12 lg:py-8">
                <div className="inline-block px-4 py-1 bg-foreground text-background text-sm mb-4">
                  {event.category}
                </div>
                <h2 className="text-3xl lg:text-4xl mb-6 tracking-tight text-foreground">
                  {event.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {event.description}
                </p>

                {/* Event Details */}
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{event.date}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{event.time}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{event.location}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{event.attendees}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
