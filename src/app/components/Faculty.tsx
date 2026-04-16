import { Mail } from "lucide-react";

export function Faculty() {
  const faculty = [
    {
      id: 1,
      name: "Dr. Patricia Morrison",
      role: "Directora del Programa de Pintura",
      department: "Pintura",
      bio: "Artista y educadora con más de 20 años de experiencia. Sus obras han sido exhibidas en museos internacionales.",
      email: "patricia.morrison@yale.edu",
      image: "https://images.unsplash.com/photo-1758522276148-08cb5c3c8021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwcHJvZmVzc29yJTIwdGVhY2hpbmclMjBhcnR8ZW58MXx8fHwxNzc2MzE3NjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Profesor de Diseño Gráfico",
      department: "Diseño Gráfico",
      bio: "Diseñador galardonado con experiencia en branding para Fortune 500. Especialista en diseño editorial.",
      email: "michael.chen@yale.edu",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfHx8fDE3NzYzMTgwNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      name: "Sarah Williams",
      role: "Profesora de Fotografía",
      department: "Fotografía",
      bio: "Fotógrafa documental reconocida internacionalmente. Sus trabajos han aparecido en National Geographic y Time.",
      email: "sarah.williams@yale.edu",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMHdvbWFufGVufDF8fHx8MTc3NjMxODA1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      name: "Dr. James Rodriguez",
      role: "Director del Programa de Escultura",
      department: "Escultura",
      bio: "Escultor y teórico del arte contemporáneo. Sus instalaciones públicas adornan ciudades alrededor del mundo.",
      email: "james.rodriguez@yale.edu",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMG1hbiUyMGJlYXJkfGVufDF8fHx8MTc3NjMxODA1N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      name: "Emma Thompson",
      role: "Profesora de Teoría del Arte",
      department: "Todas las áreas",
      bio: "Historiadora del arte especializada en movimientos contemporáneos. Autora de tres libros sobre arte moderno.",
      email: "emma.thompson@yale.edu",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjMxODA1OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      name: "David Kim",
      role: "Profesor de Nuevos Medios",
      department: "Diseño Gráfico",
      bio: "Artista digital pionero en motion graphics y arte generativo. Colaborador frecuente con estudios de animación.",
      email: "david.kim@yale.edu",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBhc2lhbnxlbnwxfHx8fDE3NzYzMTgwNTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Facultad
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Aprende de artistas y educadores de renombre internacional que están dedicados a tu desarrollo creativo y profesional.
          </p>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {faculty.map((member) => (
            <div key={member.id} className="border border-border hover:border-foreground transition-all duration-300">
              {/* Photo */}
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="p-6 lg:p-8">
                <h3 className="text-2xl mb-2 text-foreground">{member.name}</h3>
                <p className="text-muted-foreground mb-1 font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground mb-4">{member.department}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {member.bio}
                </p>
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{member.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
