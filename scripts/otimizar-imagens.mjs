// Gera as imagens otimizadas do site a partir da pasta local de originais (fora do git).
// Uso: npm run imagens  (variável BRUTOS aponta para a pasta de originais; padrão: ./_brutos)
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const BRUTOS = path.join(process.env.BRUTOS || "_brutos", "rembrandt");
const SAIDA = "src/assets/rembrandt";
sharp.cache(false);

async function salvar(img, destino, { largura = 2000, qualidade = 80 } = {}) {
  await mkdir(path.dirname(destino), { recursive: true });
  const info = await img.resize({ width: largura, withoutEnlargement: true }).webp({ quality: qualidade, effort: 6 }).toFile(destino);
  console.log(destino, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
const obra = (hora) => path.join(BRUTOS, "obra-2025-09", `WhatsApp Image 2025-09-12 at ${hora}.jpeg`);
const persp = (hora) => path.join(BRUTOS, "perspectivas", `WhatsApp Image 2025-01-29 at ${hora}.jpeg`);

// Abertura: foto real da fachada (1200x1600). Recorte horizontal ampliado para telas largas e recorte em pé para o celular.
const fachada = obra("19.11.49");
{
  const horizontal = await sharp(fachada).extract({ left: 0, top: 330, width: 1200, height: 750 }).resize({ width: 2400, kernel: "lanczos3" }).sharpen({ sigma: 0.6 }).toBuffer();
  await salvar(sharp(horizontal), path.join(SAIDA, "fotos", "fachada.webp"), { largura: 2400, qualidade: 78 });
  const vertical = await sharp(fachada).extract({ left: 150, top: 0, width: 900, height: 1600 }).toBuffer();
  await salvar(sharp(vertical), path.join(SAIDA, "fotos", "fachada-vertical.webp"), { largura: 1080, qualidade: 80 });
  await salvar(sharp(fachada), path.join(SAIDA, "fotos", "fachada-inteira.webp"), { largura: 1200 });
  await sharp(fachada).extract({ left: 0, top: 420, width: 1200, height: 630 }).jpeg({ quality: 84, mozjpeg: true }).toFile("public/og-rembrandt.jpg");
  console.log("public/og-rembrandt.jpg");
}

// Fotos reais do prédio e da vista (setembro de 2025).
const FOTOS = {
  "19.11.47": "vista-cidade",
  "19.11.47 (2)": "vista-serra",
  "19.11.48 (1)": "varanda",
  "19.11.46 (2)": "varanda-gourmet",
  "19.11.48 (3)": "fachada-rua",
};
for (const [hora, nome] of Object.entries(FOTOS)) await salvar(sharp(obra(hora)), path.join(SAIDA, "fotos", `${nome}.webp`), { largura: 1600 });

// Perspectivas artísticas.
const PERSPECTIVAS = { "08.25.42": "piscina", "08.26.32": "salao-festas", "08.26.43": "playground" };
for (const [hora, nome] of Object.entries(PERSPECTIVAS)) await salvar(sharp(persp(hora)), path.join(SAIDA, "perspectivas", `${nome}.webp`));
await salvar(sharp(path.join(BRUTOS, "book", "book_rembrandt_p008_08.jpg")), path.join(SAIDA, "perspectivas", "living.webp"));
{
  // Fachada do book: recorte que deixa de fora as legendas laterais impressas na arte.
  const arq = path.join(BRUTOS, "book", "book_rembrandt_p003_03.jpg");
  const { width: L, height: H } = await sharp(arq).metadata();
  const img = sharp(arq).extract({ left: Math.round(L * 0.105), top: 0, width: Math.round(L * 0.85), height: H });
  await salvar(img, path.join(SAIDA, "perspectivas", "fachada.webp"));
}

// Plantas: versões sobre fundo branco, com margem.
const PLANTAS = { "08.27.26": "planta-70-77", "08.28.06": "planta-74-56", "08.27.46": "planta-81-84" };
for (const [hora, nome] of Object.entries(PLANTAS)) {
  const img = sharp(persp(hora)).trim({ background: "#fff", threshold: 12 }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: "#fff" });
  await salvar(img, path.join(SAIDA, "plantas", `${nome}.webp`), { largura: 1800, qualidade: 88 });
}
