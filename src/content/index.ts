// Ponto único de troca do empreendimento exibido pela LP.
import { rembrandt } from "./rembrandt";

export const empreendimento = rembrandt;

export const marca = {
  logo: "/marca/rembrandt.svg",
  logoBranco: "/marca/rembrandt-branco.svg",
  logoProporcao: 334 / 100,
};

export const coli = {
  nome: "Coli",
  site: process.env.NEXT_PUBLIC_COLI_SITE_URL || "https://www.coliimoveis.com.br",
  instagram: "https://www.instagram.com/coliempreendimentos",
};
