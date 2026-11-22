export type StoreService = {
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  fit?: "cover" | "contain";
  cta: string;
  price?: number;
  message?: string;
  href?: string;
};

export const STORE_SERVICES: StoreService[] = [
  {
    title: "Ensamble gamer y profesional",
    text: "Armamos tu PC a la medida: rendimiento, refrigeración y estética.",
    image: "/products/15.webp",
    imageAlt: "Torre gamer ensamblada",
    cta: "Cotizar ensamble",
    message: "Hola ComputerX, quiero cotizar el ensamble de un PC.",
  },
  {
    title: "Mantenimiento",
    text: "Diagnóstico, limpieza, cambio de pasta térmica y recuperación de equipos.",
    image: "/brand/servicio-mantenimiento.jpg",
    imageAlt: "Técnico realizando mantenimiento de un portátil",
    fit: "cover" as const,
    cta: "Agendar revisión",
    message: "Hola ComputerX, quiero agendar una revisión de mi equipo.",
  },
  {
    title: "Optimización de tu equipo",
    text: "Dejamos el equipo más ágil: sistema, arranque y programas que estorban.",
    price: 50000,
    image: "/brand/servicio-software.jpg",
    imageAlt: "Optimización del sistema y programas",
    fit: "cover" as const,
    cta: "Agendar optimización",
    message: "Hola ComputerX, quiero la optimización de equipo por $50.000.",
  },
  {
    title: "Computadores y componentes",
    text: "Torres, portátiles, RAM, SSD, tarjetas de video y periféricos listos para entregar.",
    image: "/products/18.webp",
    imageAlt: "Procesador",
    cta: "Ver componentes",
    href: "/catalogo?categoria=Componentes%20de%20PC",
  },
  {
    title: "Celulares: venta y reparación",
    text: "Equipos nuevos y soporte técnico para que no te quedes sin conectarte.",
    image: "/products/6.webp",
    imageAlt: "Celular",
    cta: "Ver celulares",
    href: "/catalogo?categoria=Celulares%20y%20Movilidad",
  },
];

export const CIVIL_SERVICES = [
  {
    title: "Renders 3D",
    price: 25000,
    unit: "por metro cuadrado",
    image: "/brand/servicio-ingenieria.jpg",
  },
  {
    title: "Planos estructurales",
    price: 8000,
    unit: "por metro cuadrado",
    image: "/brand/plano-estructural.png",
  },
  {
    title: "Planos arquitectónicos",
    price: 12000,
    unit: "por metro cuadrado",
    image: "/brand/plano-arquitectonico.png",
  },
] as const;

export const LICENSES: { name: string; detail: string; price: number | null }[] = [
  { name: "AutoCAD 2021", detail: "Licencia permanente", price: 80000 },
  { name: "Civil 3D 2021", detail: "Licencia permanente", price: 80000 },
  { name: "AutoCAD 2022 al 2027", detail: "Suscripción anual", price: 60000 },
  { name: "Civil 3D 2022 al 2027", detail: "Suscripción anual", price: 60000 },
  { name: "Revit 2024 al 2027", detail: "Suscripción anual", price: 90000 },
  { name: "Navisworks 2024 al 2027", detail: "Suscripción anual", price: 90000 },
  { name: "Lumion 2024 Pro", detail: "Licencia permanente", price: 90000 },
  { name: "SketchUp versión básica", detail: "Suscripción anual", price: 90000 },
  { name: "V-Ray para SketchUp", detail: "Suscripción anual", price: 90000 },
  { name: "Activación o instalación de Office", detail: "Servicio", price: 40000 },
  { name: "Suite de Adobe, paquete completo", detail: "Suscripción anual", price: 90000 },
  {
    name: "Suite de Adobe, módulo individual",
    detail: "Suscripción anual",
    price: 50000,
  },
  {
    name: "CYPECAD 2018M, módulo completo",
    detail: "Licencia permanente",
    price: 70000,
  },
  {
    name: "Activación de Windows",
    detail: "Te confirmamos el valor por WhatsApp",
    price: null,
  },
];
