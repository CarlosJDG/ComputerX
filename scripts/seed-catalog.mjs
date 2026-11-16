#!/usr/bin/env node
/**
 * Lee INSUMOS/PRODUCTOS COMPUTERX.xlsx y genera src/data/products.json
 * Mapea fotos de INSUMOS/FOTOS/{COD}.* → public/products/
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import xlsx from "xlsx";
const XLSX = xlsx.default ?? xlsx;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const excelPath = path.join(root, "INSUMOS", "PRODUCTOS COMPUTERX.xlsx");
const fotosDir = path.join(root, "INSUMOS", "FOTOS");
const publicProducts = path.join(root, "public", "products");
const outJson = path.join(root, "src", "data", "products.json");

/** Descripciones investigadas / enriquecidas para flagships */
const RESEARCHED = {
  1: "Smartphone 4G con pantalla HD+ de 6.74\" a 90 Hz, 4 GB de RAM, 256 GB de almacenamiento, batería de 6000 mAh con carga 15W, cámara trasera 13 MP y frontal 5 MP. Resistencia IP54 y realme UI sobre Android 15. Ideal para uso diario con gran autonomía.",
  2: "Motorola G06 Dual SIM con 256 GB de almacenamiento y 4 GB de RAM. Pantalla amplia, diseño en color naranja y rendimiento pensado para redes sociales, mensajería y multimedia diaria. Equipo accesible con buena capacidad de almacenamiento.",
  3: "Xiaomi Redmi 15C con pantalla Dot Drop de 6.9\" hasta 120 Hz, 4 GB RAM + 256 GB, cámara 50 MP, batería 6000 mAh con carga rápida 33W y HyperOS. Resistencia IP64. Excelente autonomía y pantalla fluida en categoría de entrada.",
  4: "POCO C81 Pro Dual SIM con 4 GB RAM, 256 GB ROM, pantalla LCD 6.9\" y HyperOS 3. Enfocado en almacenamiento amplio y uso cotidiano: redes, video y productividad básica a un precio competitivo.",
  5: "Samsung Galaxy A17 4G con 8 GB RAM, 256 GB, pantalla Super AMOLED 6.7\" FHD+ a 90 Hz, Helio G99, triple cámara 50 MP con OIS, batería 5000 mAh (carga 25W) y One UI 7 / Android 15. Equilibrio premium en gama media.",
  6: "iPhone 17 256 GB en Azul neblina. La línea más reciente de Apple: rendimiento de punta, cámara avanzada, ecosistema iOS y actualización prolongada. Equipo premium para quienes buscan lo último en Apple.",
};

const CATEGORY_BLURBS = {
  CELULARES: "Smartphone nuevo con garantía ComputerX. Consulta disponibilidad de color y accesorios por WhatsApp.",
  PORTATIL: "Portátil listo para estudio, trabajo y productividad. Incluye sistema operativo según descripción del equipo.",
  "PC ESCRITORIO": "Torre de escritorio ensamblada / configurada para alto rendimiento. Ideal para gaming o tareas exigentes.",
  "TODO EN UNO": "Computador All-in-One: pantalla integrada, menos cables y escritorio limpio.",
  PROCESADOR: "Procesador para upgrade o ensamble. Verifica compatibilidad de socket y placa madre.",
  "TARJETA DE VIDEO": "GPU dedicada para gaming, edición y render. Confirma fuente de poder y espacio en gabinete.",
  "MEMORIA RAM": "Módulo de memoria RAM. Revisa tipo (DDR4/DDR5), frecuencia y si es para portátil o escritorio.",
  "DISCO DURO INTERNO": "Almacenamiento interno (SSD/HDD). Acelera tu equipo o amplía capacidad.",
  GABINETE: "Gabinete para PC con buen flujo de aire y espacio para componentes.",
  DIADEMAS: "Auriculares / diadema para gaming, música o videollamadas.",
  AURICULARES: "Auriculares de calidad para uso diario o gaming.",
  TECLADOS: "Teclado para productividad o gaming. Verifica conexión (USB / inalámbrico).",
  MOUSES: "Mouse ergonómico o gamer. Precisión y comodidad para el día a día.",
  MONITORES: "Monitor para trabajo, estudio o entretenimiento. Revisa resolución y tasa de refresco.",
  "SMART TV": "Televisor Smart con apps de streaming. Confirma tamaño y resolución según tu espacio.",
  CONSOLAS: "Consola de videojuegos. Pregunta por juegos y accesorios disponibles.",
  MANDOS: "Control / mando compatible. Ideal como reemplazo o segundo jugador.",
  TABLETS: "Tablet para estudio, lectura y multimedia.",
  SMARTWATCHES: "Reloj inteligente para notificaciones, salud y estilo.",
  SILLAS: "Silla ergonómica / gamer para largas jornadas.",
  PARLANTES: "Parlantes con buen sonido para casa, PC o fiestas.",
  NEVERAS: "Nevera / refrigerador. Verifica medidas y eficiencia energética.",
  LAVADORAS: "Lavadora. Confirma capacidad y tipo de carga.",
  IMPRESORA: "Impresora para hogar u oficina. Pregunta por tinta/tóner.",
  CAMARAS: "Cámara para fotografía o videovigilancia según modelo.",
  PROYECTOR: "Proyector para cine en casa, clases o presentaciones.",
  BOARD: "Placa madre (motherboard). Verifica socket, chipset y formato.",
  "FUENTE DE PODER": "Fuente de poder certificada. Dimensiona según tus componentes.",
  REFRIGERACION: "Solución de refrigeración para CPU o gabinete.",
  STREAMING: "Accesorio / dispositivo para streaming y captura.",
  MEMORIAS: "Memoria flash / USB / microSD para respaldos y expansión.",
  "POWER BANKS": "Batería portátil para cargar tu celular o tablet fuera de casa.",
  "USB HUBS": "Hub USB para expandir puertos de tu PC o portátil.",
  MICROFONOS: "Micrófono para streaming, podcast o videollamadas.",
  UPS: "UPS / regulador para proteger tus equipos de picos de voltaje.",
  FREIDORAS: "Freidora de aire para cocina práctica y más saludable.",
  LICUADORAS: "Licuadora para batidos y cocina diaria.",
  CAFETERAS: "Cafetera para tu rutina matutina.",
  SANDUCHERA: "Sanduchera práctica para snacks rápidos.",
  EXPRIMIDOR: "Exprimidor para jugos frescos.",
  SECADORES: "Secador de cabello.",
  PLANCHA: "Plancha para ropa.",
  ASPIRADORA: "Aspiradora para el hogar.",
  RECORTADOR: "Recortadora de cabello / barba.",
  AFEITADORA: "Afeitadora eléctrica.",
  DRON: "Dron para fotografía / recreación. Revisa regulaciones locales.",
  ARBOL: "Árbol / decoración navideña o similar según modelo.",
  OLLA: "Olla arrocera / electrodoméstico de cocina.",
  "OLLA ARROCERA": "Olla arrocera para porciones familiares.",
};

function slugify(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function buildDescription(id, name, category) {
  if (RESEARCHED[id]) return RESEARCHED[id];
  const blurb = CATEGORY_BLURBS[category] || "Producto disponible en ComputerX. Consulta por WhatsApp para más detalles y garantía.";
  const clean = name.replace(/\s+/g, " ").trim();
  return `${clean}. ${blurb}`;
}

function findImage(cod) {
  if (!fs.existsSync(fotosDir)) return null;
  const files = fs.readdirSync(fotosDir);
  const match = files.find((f) => {
    const m = f.match(/^(\d+)\.(webp|png|jpg|jpeg|gif)$/i);
    return m && Number(m[1]) === cod;
  });
  return match || null;
}

function main() {
  if (!fs.existsSync(excelPath)) {
    console.error("No se encontró el Excel:", excelPath);
    process.exit(1);
  }

  fs.mkdirSync(publicProducts, { recursive: true });
  fs.mkdirSync(path.dirname(outJson), { recursive: true });

  const wb = XLSX.readFile(excelPath);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: null });

  const products = [];
  const usedSlugs = new Set();

  for (const row of rows) {
    const id = Number(row.COD);
    if (!Number.isFinite(id)) continue;
    const name = String(row.PRODUCTO || "").replace(/\s+/g, " ").trim();
    const category = String(row.CATEGORIA || "OTROS").trim();
    const cost = row["$"] != null ? Number(row["$"]) : null;
    const markup = row["$+"] != null ? Number(row["$+"]) : null;
    const price = row.VF != null ? Math.round(Number(row.VF)) : null;
    if (!name || !price) continue;

    let slug = `${id}-${slugify(name)}`;
    if (usedSlugs.has(slug)) slug = `${slug}-${id}`;
    usedSlugs.add(slug);

    const imgFile = findImage(id);
    let image = null;
    if (imgFile) {
      const dest = path.join(publicProducts, imgFile);
      fs.copyFileSync(path.join(fotosDir, imgFile), dest);
      image = `/products/${imgFile}`;
    }

    products.push({
      id,
      sku: `CX-${String(id).padStart(4, "0")}`,
      name,
      slug,
      category,
      description: buildDescription(id, name, category),
      price,
      cost,
      markup,
      image,
      active: true,
    });
  }

  products.sort((a, b) => a.id - b.id);
  fs.writeFileSync(outJson, JSON.stringify(products, null, 2), "utf8");

  const withImg = products.filter((p) => p.image).length;
  const cats = [...new Set(products.map((p) => p.category))].sort();
  console.log(`Seed OK: ${products.length} productos, ${withImg} con foto, ${cats.length} categorías`);
  console.log(`Escrito: ${outJson}`);
}

main();
