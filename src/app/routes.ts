import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Directory } from "./components/Directory";
import { Admissions } from "./components/Admissions";
import { Gallery } from "./components/Gallery";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Faculty } from "./components/Faculty";
import { Events } from "./components/Events";
import { Painting } from "./components/departments/Painting";
import { GraphicDesign } from "./components/departments/GraphicDesign";
import { Photography } from "./components/departments/Photography";
import { Sculpture } from "./components/departments/Sculpture";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "directorio", Component: Directory },
      { path: "directorio/pintura", Component: Painting },
      { path: "directorio/diseno-grafico", Component: GraphicDesign },
      { path: "directorio/fotografia", Component: Photography },
      { path: "directorio/escultura", Component: Sculpture },
      { path: "admisiones", Component: Admissions },
      { path: "galeria", Component: Gallery },
      { path: "acerca", Component: About },
      { path: "contacto", Component: Contact },
      { path: "facultad", Component: Faculty },
      { path: "eventos", Component: Events },
    ],
  },
]);