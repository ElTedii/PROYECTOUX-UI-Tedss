import { useState } from "react";
import { Check, FileText, GraduationCap, Send, Calendar } from "lucide-react";

export function Admissions() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: "Portafolio",
      description: "Presenta 15-20 obras que representen tu mejor trabajo artístico. Incluye una variedad de técnicas y medios.",
      icon: FileText,
      requirements: [
        "15-20 obras originales",
        "Imágenes de alta calidad (mín. 300 dpi)",
        "Descripción de cada trabajo",
        "Formato PDF (máx. 20 MB)"
      ]
    },
    {
      id: 1,
      title: "Examen de Admisión",
      description: "Participa en nuestra evaluación creativa que incluye ejercicios prácticos y entrevista personal.",
      icon: GraduationCap,
      requirements: [
        "Ejercicio práctico de 3 horas",
        "Entrevista con el comité",
        "Presentación de concepto",
        "Análisis crítico de obra"
      ]
    },
    {
      id: 2,
      title: "Documentación",
      description: "Completa tu solicitud con los documentos académicos y personales requeridos.",
      icon: Send,
      requirements: [
        "Formulario de aplicación completo",
        "Transcripciones académicas oficiales",
        "Carta de motivación",
        "Dos cartas de recomendación"
      ]
    },
    {
      id: 3,
      title: "Plazos",
      description: "Mantente al tanto de las fechas importantes del proceso de admisión.",
      icon: Calendar,
      requirements: [
        "Aplicación temprana: 1 de Noviembre",
        "Aplicación regular: 15 de Enero",
        "Notificación de admisión: 1 de Abril",
        "Confirmación de matrícula: 1 de Mayo"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight text-foreground">
            Admisiones
          </h1>
          <div className="w-24 h-1 bg-foreground mb-8" />
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
            Tu camino hacia una educación artística de clase mundial comienza aquí. Sigue estos pasos para completar tu aplicación.
          </p>
        </div>
      </section>

      {/* Stepper Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        {/* Progress Stepper */}
        <div className="mb-16 lg:mb-24">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                {/* Step Circle */}
                <button
                  onClick={() => setCurrentStep(index)}
                  className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                    currentStep === index
                      ? "bg-foreground border-foreground scale-110"
                      : currentStep > index
                      ? "bg-foreground border-foreground"
                      : "bg-background border-border hover:border-muted-foreground"
                  }`}
                >
                  {currentStep > index ? (
                    <Check className="w-6 h-6 text-background" />
                  ) : (
                    <span
                      className={`text-sm ${
                        currentStep === index ? "text-background" : "text-muted-foreground"
                      }`}
                    >
                      {index + 1}
                    </span>
                  )}
                </button>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 transition-all duration-300 ${
                      currentStep > index ? "bg-foreground" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step Labels */}
          <div className="flex items-start justify-between max-w-4xl mx-auto mt-4">
            {steps.map((step, index) => (
              <div
                key={`label-${step.id}`}
                className="flex-1 text-center px-2"
                style={{ maxWidth: `${100 / steps.length}%` }}
              >
                <p
                  className={`text-sm transition-all duration-300 ${
                    currentStep === index
                      ? "text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border p-8 lg:p-12">
            <div className="flex items-start gap-6 mb-8">
              <div className="p-4 bg-foreground">
                {(() => {
                  const Icon = steps[currentStep].icon;
                  return <Icon className="w-8 h-8 text-background" />;
                })()}
              </div>
              <div className="flex-1">
                <h2 className="text-3xl lg:text-4xl mb-4 tracking-tight text-foreground">
                  {steps[currentStep].title}
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {steps[currentStep].description}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl mb-6 text-foreground">Requisitos:</h3>
              <ul className="space-y-4">
                {steps[currentStep].requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 border-2 border-foreground flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-foreground" />
                    </div>
                    <span className="text-muted-foreground leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
              <button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className="px-8 py-3 border border-foreground text-foreground hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              <button
                onClick={() =>
                  setCurrentStep(Math.min(steps.length - 1, currentStep + 1))
                }
                disabled={currentStep === steps.length - 1}
                className="px-8 py-3 bg-foreground text-background hover:opacity-80 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}