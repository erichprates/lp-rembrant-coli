// Conteúdo do Rembrandt Residencial.
// Para criar a LP de outro empreendimento, duplique este arquivo, troque textos e imagens
// e aponte src/content/index.ts para o novo conteúdo.
import type { Empreendimento } from "./tipos";

import fachadaFoto from "@/assets/rembrandt/fotos/fachada.webp";
import fachadaFotoVertical from "@/assets/rembrandt/fotos/fachada-vertical.webp";
import fachadaInteira from "@/assets/rembrandt/fotos/fachada-inteira.webp";
import fachadaRua from "@/assets/rembrandt/fotos/fachada-rua.webp";
import vistaCidade from "@/assets/rembrandt/fotos/vista-cidade.webp";
import vistaSerra from "@/assets/rembrandt/fotos/vista-serra.webp";
import varanda from "@/assets/rembrandt/fotos/varanda.webp";
import varandaGourmet from "@/assets/rembrandt/fotos/varanda-gourmet.webp";

import fachada from "@/assets/rembrandt/perspectivas/fachada.webp";
import living from "@/assets/rembrandt/perspectivas/living.webp";
import piscina from "@/assets/rembrandt/perspectivas/piscina.webp";
import salaoFestas from "@/assets/rembrandt/perspectivas/salao-festas.webp";
import playground from "@/assets/rembrandt/perspectivas/playground.webp";

import p7077 from "@/assets/rembrandt/plantas/planta-70-77.webp";
import p7456 from "@/assets/rembrandt/plantas/planta-74-56.webp";
import p8184 from "@/assets/rembrandt/plantas/planta-81-84.webp";

const PA = "Perspectiva artística";
const FR = "Foto real";

export const rembrandt: Empreendimento = {
  slug: "rembrandt",
  nome: "Rembrandt Residencial",
  nomePartes: ["Rembrandt", "Residencial"],
  nomeCurto: "Rembrandt",
  local: "Barranco, Taubaté",
  endereco: "Rua Professor Joffre Alves Furquim, 161, Barranco, Taubaté, SP",
  enderecoEstruturado: { rua: "Rua Professor Joffre Alves Furquim, 161, Barranco", cidade: "Taubaté", uf: "SP" },
  imagemCompartilhamento: { src: "/og-rembrandt.jpg", alt: "Fachada do Rembrandt Residencial, em Taubaté" },
  seo: {
    titulo: "Rembrandt Residencial | Apartamentos no Barranco, Taubaté",
    descricao:
      "Apartamentos de 2 ou 3 dormitórios com suíte, de 70 a 81 m², com varanda gourmet, no Barranco, em Taubaté (SP). Torre única com lazer. Realização Coli.",
  },
  whatsapp: { mensagemPadrao: "Olá! Quero saber mais sobre o Rembrandt Residencial." },

  hero: {
    selo: "Fotos reais do prédio",
    frase: "Apartamentos de 2 ou 3 dormitórios com suíte e varanda gourmet, em torre única.",
    imagem: { src: fachadaFoto, alt: "Fachada do Rembrandt Residencial, em Taubaté", legenda: `${FR} da fachada`, foco: "50% 40%" },
    imagemVertical: fachadaFotoVertical,
  },

  confianca: {
    titulo: "Projeto aprovado e incorporação registrada.",
    texto:
      "O Rembrandt Residencial tem projeto aprovado na Prefeitura de Taubaté e incorporação registrada em cartório. Realização de quem constrói no Vale do Paraíba há mais de 40 anos.",
    numeros: [
      { valor: "+40", rotulo: "anos de história" },
      { valor: "+30", rotulo: "empreendimentos entregues" },
      { valor: "+1.900", rotulo: "unidades entregues" },
    ],
  },

  lugar: {
    olho: "O lugar",
    titulo: "Barranco. A cidade perto, a serra no horizonte.",
    mapa: "cidade",
    paragrafos: [
      "O Rembrandt Residencial fica no Barranco, em Taubaté, a 450 metros da Avenida Itália. A frente do prédio é na Rua Professor Joffre Alves Furquim e os fundos dão para a Rua Professora Brasília Indiani.",
      "Do alto, as varandas se abrem para a cidade e para a serra. A foto abaixo foi feita no próprio prédio.",
    ],
    destaques: [
      { valor: "450 m", rotulo: "da Avenida Itália" },
      { valor: "Barranco", rotulo: "bairro residencial de Taubaté" },
      { valor: "Cidade e serra", rotulo: "na vista das varandas" },
    ],
    imagens: [
      { src: vistaCidade, alt: "Taubaté vista de uma varanda do Rembrandt Residencial", legenda: "Foto real da vista, feita do prédio" },
      { src: vistaSerra, alt: "Vista para a cidade e a serra a partir do Rembrandt Residencial", legenda: "Foto real da vista, feita do prédio" },
    ],
    pontos: [
      { n: 1, nome: "Avenida Itália", detalhe: "A 450 metros", x: 640, y: 150 },
      { n: 2, nome: "Rua Professor Joffre Alves Furquim", detalhe: "Frente do prédio", x: 190, y: 372 },
      { n: 3, nome: "Rua Professora Brasília Indiani", detalhe: "Fundos do prédio", x: 190, y: 232 },
    ],
    cta: { rotulo: "Agendar uma visita", mensagem: "Olá! Quero agendar uma visita ao Rembrandt Residencial, em Taubaté." },
  },

  projeto: {
    olho: "O projeto",
    titulo: "Torre única, plantas integradas e varanda gourmet com churrasqueira.",
    paragrafos: [
      "O Rembrandt Residencial reúne 92 apartamentos em uma única torre, com 15 pavimentos tipo e cobertura. São seis apartamentos por andar, em três opções de planta: de 70,77 m² e 74,56 m², com 2 dormitórios, e de 81,84 m², com 3 dormitórios. Todas têm 1 suíte. Há também coberturas de 118,98 m².",
      "Sala e cozinha se integram à varanda gourmet, que vem com churrasqueira e pia. Cada apartamento tem 1 ou 2 vagas de garagem.",
    ],
    numeros: [
      { valor: "2 ou 3", rotulo: "dormitórios, com 1 suíte", icone: "casa" },
      { valor: "92", rotulo: "apartamentos em torre única", icone: "edificio" },
      { valor: "70,77 a 81,84 m²", rotulo: "nas plantas, e coberturas de 118,98 m²", icone: "trena" },
      { valor: "15 pavimentos", rotulo: "tipo, mais a cobertura, com 3 elevadores", icone: "planta" },
    ],
    diferenciais: [
      "Varanda gourmet com churrasqueira e pia",
      "Infraestrutura para ar-condicionado",
      "Varanda técnica",
      "Medição individual de energia, gás e água",
      "Bacias com sistema dual flush",
      "Vagas para motos e para carga e descarga",
      "Portaria e vagas externas para visitantes",
      "Espaço para bicicletário",
    ],
    imagem: { src: living, alt: "Living integrado à varanda gourmet", legenda: `${PA} do living` },
    cta: { rotulo: "Falar com um consultor", mensagem: "Olá! Quero conhecer o projeto do Rembrandt Residencial." },
  },

  galeria: {
    olho: "Galeria",
    titulo: "Um passeio pelo Rembrandt Residencial.",
    texto: "Fotos reais do prédio e perspectivas dos ambientes. Toque em uma imagem para ampliar.",
    imagens: [
      { src: fachadaInteira, alt: "Fachada do Rembrandt Residencial vista da rua", legenda: `${FR} da fachada` },
      { src: living, alt: "Living do apartamento", legenda: `${PA} do living` },
      { src: vistaSerra, alt: "Vista para a cidade e a serra", legenda: `${FR} da vista` },
      { src: piscina, alt: "Piscina adulto e infantil", legenda: `${PA} da piscina` },
      { src: salaoFestas, alt: "Salão de festas", legenda: `${PA} do salão de festas` },
      { src: playground, alt: "Playground", legenda: `${PA} do playground` },
      { src: fachada, alt: "Perspectiva da fachada do Rembrandt Residencial", legenda: `${PA} da fachada` },
    ],
  },

  plantas: {
    olho: "Plantas",
    titulo: "Três plantas, todas com suíte e varanda gourmet.",
    texto: "De 70,77 m² a 81,84 m². Escolha uma opção para ver a planta e receba o material completo no seu WhatsApp.",
    aviso:
      "Perspectivas artísticas das plantas. Móveis, utensílios e equipamentos são sugestões de decoração e não fazem parte do memorial descritivo. Metragens sujeitas a alterações.",
    itens: [
      { id: "70-77", grupo: "apartamentos", area: "70,77 m²", titulo: "2 dormitórios, 1 suíte", finais: "Finais 1 e 6", dormitorios: "2 dormitórios, sendo 1 suíte", extras: "Varanda gourmet com churrasqueira", imagem: p7077 },
      { id: "74-56", grupo: "apartamentos", area: "74,56 m²", titulo: "2 dormitórios, 1 suíte", finais: "Finais 2 e 5", dormitorios: "2 dormitórios, sendo 1 suíte", extras: "Varanda gourmet com churrasqueira", imagem: p7456 },
      { id: "81-84", grupo: "apartamentos", area: "81,84 m²", titulo: "3 dormitórios, 1 suíte", finais: "Finais 3 e 4", dormitorios: "3 dormitórios, sendo 1 suíte", extras: "Varanda gourmet com churrasqueira", imagem: p8184 },
    ],
  },

  lazer: {
    olho: "Lazer",
    titulo: "Lazer para todas as idades, dentro do condomínio.",
    texto: "Piscina, sauna, salão de festas e espaços para as crianças, para o treino e para os jogos.",
    itens: [
      { nome: "Piscina adulto e infantil", icone: "piscina", imagem: { src: piscina, alt: "Piscina adulto e infantil do Rembrandt Residencial", legenda: PA } },
      { nome: "Salão de festas", icone: "taca", imagem: { src: salaoFestas, alt: "Salão de festas", legenda: PA } },
      { nome: "Playground", icone: "playground", imagem: { src: playground, alt: "Playground", legenda: PA } },
      { nome: "Sauna", icone: "sauna" },
      { nome: "Brinquedoteca", icone: "brinquedoteca" },
      { nome: "Espaço fitness", icone: "academia" },
      { nome: "Salão de jogos", icone: "jogos" },
    ],
    cta: { rotulo: "Quero conhecer o lazer", mensagem: "Olá! Quero conhecer as áreas de lazer do Rembrandt Residencial." },
  },

  obra: {
    olho: "O prédio",
    titulo: "O Rembrandt Residencial já está de pé.",
    paragrafos: [
      "A torre está erguida e com a fachada pintada. As fotos ao lado foram feitas no local e mostram o prédio e as varandas como são.",
      "O consultor informa o estágio atual e agenda a sua visita para ver de perto.",
    ],
    status: { destaque: "Fotos reais.", texto: "Sem perspectiva e sem montagem: é o prédio como está." },
    fotos: [
      { src: fachadaRua, alt: "Fachada do Rembrandt Residencial vista da calçada", legenda: FR },
      { src: varanda, alt: "Varanda de um apartamento, com vista para a cidade", legenda: FR },
      { src: varandaGourmet, alt: "Varanda gourmet com churrasqueira e vista para a serra", legenda: FR },
    ],
    cta: { rotulo: "Agendar uma visita", mensagem: "Olá! Quero visitar o Rembrandt Residencial e saber em que estágio está o prédio." },
  },

  realizacao: {
    olho: "Realização Coli",
    titulo: "Quem compra Coli compra um histórico, não uma promessa.",
    paragrafos: [
      "São mais de 40 anos de construção, mais de 30 empreendimentos entregues e mais de 1.900 unidades, no Vale do Paraíba e no Litoral Norte.",
      "Em Taubaté, a Coli já entregou o Des Arts, o Tarsila do Amaral e torres do Renaissance. Construímos o que permanece.",
    ],
    tituloEntregues: "Entregues no Vale do Paraíba",
    entregues: [
      { nome: "Des Arts, Taubaté", ano: "2011" },
      { nome: "Palmeiras Imperiais, Lorena", ano: "2011" },
      { nome: "Barão da Mantiqueira, Cruzeiro", ano: "2013" },
      { nome: "Di Cavalcanti, Caçapava", ano: "2013" },
      { nome: "Portinari, Cruzeiro", ano: "2014" },
      { nome: "Pablo Picasso, Guaratinguetá", ano: "2014" },
      { nome: "Tarsila do Amaral, Taubaté", ano: "2016" },
      { nome: "Van Gogh, Lorena", ano: "2021" },
    ],
    notaEntregues: "Alguns dos empreendimentos entregues pela Coli no Vale do Paraíba.",
  },

  contato: {
    olho: "Fale com a Coli",
    titulo: "Receba a apresentação do Rembrandt Residencial.",
    texto: "Deixe seu contato. Um consultor da Coli Vendas envia o material e tira suas dúvidas pelo WhatsApp.",
  },

  faq: [
    {
      pergunta: "Posso financiar a compra?",
      resposta:
        "As formas de pagamento e as possibilidades de financiamento são apresentadas pelo consultor, de acordo com o seu perfil. Fale com o time comercial para receber uma orientação individual.",
    },
    {
      pergunta: "Posso visitar o Rembrandt Residencial?",
      resposta: "Sim. A visita é agendada com o consultor, que acompanha você no local e apresenta o prédio e a região do Barranco.",
    },
    {
      pergunta: "Como está a documentação do empreendimento?",
      resposta:
        "O projeto foi aprovado na Prefeitura de Taubaté e a incorporação está registrada em cartório. O consultor apresenta a documentação completa, incluindo o registro de incorporação e o memorial descritivo.",
    },
    {
      pergunta: "Em que estágio está o prédio?",
      resposta: "A torre está erguida, como mostram as fotos desta página. O consultor informa o estágio atual e compartilha os registros mais recentes sempre que você quiser.",
    },
  ],

  rodape: {
    creci: "[A CONFIRMAR: CRECI]",
    registro: "Incorporação registrada na matrícula nº 143.892 do Cartório de Registro de Imóveis de Taubaté (SP). Projeto aprovado na Prefeitura de Taubaté sob nº 7.296/2017.",
    incorporacao: "Residencial Rembrandt Emp. Imob. Ltda., CNPJ 26.136.345/0001-60",
    avisos: [
      "Imagens meramente ilustrativas. Metragens e imagens sujeitas a alterações.",
      "Móveis, utensílios e equipamentos não fazem parte do memorial descritivo. O detalhamento de serviços, equipamentos e acabamentos consta no memorial descritivo.",
    ],
  },
};
