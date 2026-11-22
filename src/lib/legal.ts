export const LEGAL_PAGES = [
  {
    id: "terminos",
    title: "Términos y condiciones",
    body: "Los precios y disponibilidad de los productos publicados en ComputerX están sujetos a confirmación al momento de gestionar el pedido por nuestros canales oficiales de WhatsApp (@ComputerX 315 930 7284 y @ComputerX2 333 230 5860). Los envíos se realizan a nivel nacional desde nuestras sedes en Ocaña y Bogotá mediante transportadoras aliadas aseguradas; el tiempo de entrega depende de la ciudad de destino y la confirmación del pago.",
  },
  {
    id: "garantia",
    title: "Política de garantía y devoluciones",
    body: "Todos nuestros componentes, equipos y periféricos cuentan con garantía directa por defectos de fábrica según las especificaciones de cada fabricante. Para hacer efectiva la garantía es indispensable presentar la factura o comprobante de compra y conservar los empaques, manuales y accesorios originales en buen estado. La garantía no cubre daños ocasionados por golpes, humedad, fluctuaciones eléctricas, manipulación indebida o intervención técnica externa.",
  },
  {
    id: "datos",
    title: "Política de tratamiento de datos",
    body: "En cumplimiento de la Ley 1581 de 2012 (Régimen General de Protección de Datos Personales en Colombia), ComputerX informa que los datos suministrados por el cliente (nombre, teléfono, correo electrónico y dirección de entrega) se utilizan exclusivamente para cotizar, procesar pedidos, coordinar envíos y brindar soporte postventa. El titular puede solicitar la actualización o eliminación de sus datos en cualquier momento escribiendo a computerxcol@gmail.com.",
  },
] as const;

export type LegalId = (typeof LEGAL_PAGES)[number]["id"];
