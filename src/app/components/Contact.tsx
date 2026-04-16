import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      content: "1156 Chapel Street\nNew Haven, CT 06511\nEstados Unidos"
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+1 (203) 432-2600"
    },
    {
      icon: Mail,
      title: "Email",
      content: "artschool@yale.edu"
    },
    {
      icon: Clock,
      title: "Horario",
      content: "Lunes - Viernes: 9:00 - 17:00\nSábado - Domingo: Cerrado"
    }
  ];

  const departments = [
    {
      name: "Admisiones",
      email: "admissions@yale.edu",
      description: "Información sobre el proceso de aplicación"
    },
    {
      name: "Asuntos Estudiantiles",
      email: "studentaffairs@yale.edu",
      description: "Apoyo y recursos para estudiantes actuales"
    },
    {
      name: "Asuntos Académicos",
      email: "academics@yale.edu",
      description: "Consultas sobre programas y cursos"
    },
    {
      name: "Relaciones Públicas",
      email: "pr@yale.edu",
      description: "Prensa, eventos y comunicación externa"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Contacto
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Estamos aquí para responder tus preguntas y ayudarte en tu camino artístico.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl md:text-4xl mb-8 tracking-tight text-foreground">
              Información de Contacto
            </h2>
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="p-3 bg-foreground flex-shrink-0">
                    <info.icon className="w-6 h-6 text-background" />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2 text-foreground">{info.title}</h3>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {info.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Image */}
            <div className="mt-12 aspect-[4/3] overflow-hidden bg-muted">
              <img
                src="https://images.unsplash.com/photo-1746021535489-00edc5efb203?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwb2ZmaWNlJTIwbWluaW1hbGlzdCUyMGRlc2t8ZW58MXx8fHwxNzc2MzE3NjYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Oficina de contacto"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Departments */}
          <div>
            <h2 className="text-3xl md:text-4xl mb-8 tracking-tight text-foreground">
              Departamentos Específicos
            </h2>
            <div className="space-y-6">
              {departments.map((dept, index) => (
                <div 
                  key={index}
                  className="border border-border p-6 lg:p-8 hover:border-foreground transition-colors"
                >
                  <h3 className="text-2xl mb-3 text-foreground">{dept.name}</h3>
                  <p className="text-muted-foreground mb-4">{dept.description}</p>
                  <a
                    href={`mailto:${dept.email}`}
                    className="inline-flex items-center gap-2 text-foreground hover:text-muted-foreground transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{dept.email}</span>
                  </a>
                </div>
              ))}
            </div>

            {/* Visit Us */}
            <div className="mt-12 bg-card border border-border p-8 lg:p-12">
              <h3 className="text-2xl mb-4 text-foreground">Visítanos</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Te invitamos a visitar nuestras instalaciones y experimentar de primera mano la vibrante comunidad artística de Yale. Por favor, agenda tu visita con anticipación.
              </p>
              <a
                href="mailto:visit@yale.edu"
                className="inline-block px-8 py-3 bg-foreground text-background hover:opacity-80 transition-opacity"
              >
                Agendar Visita
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
