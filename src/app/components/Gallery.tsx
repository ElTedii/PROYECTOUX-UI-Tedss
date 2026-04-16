import { useState } from "react";
import { Filter } from "lucide-react";

export function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState("Todos");

  const filters = ["Todos", "Pintura", "Diseño Gráfico", "Fotografía", "Escultura"];

  const artworks = [
    {
      id: 1,
      title: "Abstracto en Azul",
      student: "Ana García",
      department: "Pintura",
      year: "2026",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nJTIwYmx1ZXxlbnwxfHx8fDE3NzYzMTc5MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      title: "Identidad Visual Moderna",
      student: "Carlos Ruiz",
      department: "Diseño Gráfico",
      year: "2026",
      image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwcG9zdGVyfGVufDF8fHx8MTc3NjMxNzkzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      title: "Retratos Urbanos",
      student: "María López",
      department: "Fotografía",
      year: "2025",
      image: "https://images.unsplash.com/photo-1531591022136-eb8b0da1e6d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHBvcnRyYWl0JTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzc2MzE3OTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      title: "Forma y Espacio",
      student: "Diego Martínez",
      department: "Escultura",
      year: "2026",
      image: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzY3VscHR1cmUlMjBhcnR8ZW58MXx8fHwxNzc2MzE3OTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      title: "Paisaje Emocional",
      student: "Laura Sánchez",
      department: "Pintura",
      year: "2025",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGxhbmRzY2FwZSUyMHBhaW50aW5nfGVufDF8fHx8MTc3NjMxNzkzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      title: "Tipografía Experimental",
      student: "Roberto Díaz",
      department: "Diseño Gráfico",
      year: "2025",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0eXBvZ3JhcGh5JTIwZXhwZXJpbWVudGFsfGVufDF8fHx8MTc3NjMxNzkzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 7,
      title: "Naturaleza Abstracta",
      student: "Elena Torres",
      department: "Fotografía",
      year: "2026",
      image: "https://images.unsplash.com/photo-1618172193622-ae2d025f4032?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMG5hdHVyZSUyMHBob3RvZ3JhcGh5fGVufDF8fHx8MTc3NjMxNzkzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 8,
      title: "Instalación Metálica",
      student: "Pedro Ramírez",
      department: "Escultura",
      year: "2025",
      image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMHNjdWxwdHVyZSUyMGluc3RhbGxhdGlvbnxlbnwxfHx8fDE3NzYzMTc5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const filteredArtworks = selectedFilter === "Todos" 
    ? artworks 
    : artworks.filter(art => art.department === selectedFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl mb-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Galería
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Descubre el trabajo creativo de nuestros talentosos estudiantes a través de los diferentes departamentos.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4 mb-12 flex-wrap">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="w-5 h-5" />
            <span>Filtrar:</span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-6 py-2 border transition-colors ${
                selectedFilter === filter
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-foreground border-border hover:border-foreground"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {filteredArtworks.map((artwork) => (
            <div key={artwork.id} className="group cursor-pointer">
              <div className="aspect-square overflow-hidden mb-4 bg-muted">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl mb-2 text-foreground group-hover:text-muted-foreground transition-colors">
                {artwork.title}
              </h3>
              <p className="text-muted-foreground mb-1">{artwork.student}</p>
              <p className="text-sm text-muted-foreground">
                {artwork.department} · {artwork.year}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
