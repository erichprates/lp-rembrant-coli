import type { PontoMapa } from "@/content/tipos";

// Mapa ilustrativo, desenhado a partir do mapa de localização do material do empreendimento. Sem escala.
type Props = { pontos: PontoMapa[]; nome: string; local?: string; tipo?: "praia" | "cidade" };

function Pontos({ pontos }: { pontos: PontoMapa[] }) {
  return (
    <>
      {pontos.map((p) => (
        <g key={p.n} transform={`translate(${p.x} ${p.y})`}>
          <circle r="18" fill="#fff" stroke="#A27B4E" strokeWidth="2" />
          <text y="6" fontSize="17" fontWeight="700" fill="#2A2C33" textAnchor="middle">
            {p.n}
          </text>
        </g>
      ))}
    </>
  );
}

// Malha urbana esquemática: ruas da quadra do empreendimento e a avenida de referência. Sem escala.
function MapaCidade({ pontos, nome, local }: Props) {
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label={`Mapa ilustrativo da localização do ${nome}, em ${local}`} className="h-auto w-full">
      <rect width="800" height="560" fill="#F1EDE5" />
      {/* áreas verdes */}
      <path d="M0 430 C90 410 170 450 250 470 C330 490 380 520 400 560 L0 560 Z" fill="#CBD9C6" />
      <path d="M690 250 C740 240 780 270 800 300 L800 440 C760 430 710 400 690 350 Z" fill="#CBD9C6" />
      {/* ruas */}
      <g stroke="#fff" strokeWidth="10" strokeLinecap="round" fill="none">
        <path d="M30 232 L600 232" />
        <path d="M30 372 L600 372" />
        <path d="M120 60 L120 520" />
        <path d="M320 150 L320 470" />
        <path d="M520 150 L520 470" />
        <path d="M30 90 L560 90" strokeWidth="7" />
        <path d="M230 372 L230 540" strokeWidth="7" />
        <path d="M430 372 L430 540" strokeWidth="7" />
      </g>
      {/* avenida de referência */}
      <path d="M640 0 C636 180 644 380 640 560" fill="none" stroke="#B9B2A4" strokeWidth="20" strokeLinecap="round" />
      <path d="M640 0 C636 180 644 380 640 560" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="10 12" />
      <text x="676" y="430" transform="rotate(-90 676 430)" fontSize="14" fontWeight="600" letterSpacing="2" fill="#55585F" textAnchor="middle">
        AV. ITÁLIA
      </text>
      <text x="420" y="218" fontSize="11" fontWeight="600" letterSpacing="1.2" fill="#6B6E75" textAnchor="middle">
        R. PROFª BRASÍLIA INDIANI
      </text>
      <text x="420" y="396" fontSize="11" fontWeight="600" letterSpacing="1.2" fill="#6B6E75" textAnchor="middle">
        R. PROF. JOFFRE ALVES FURQUIM
      </text>
      {/* distância até a avenida */}
      <path d="M540 302 L622 302" fill="none" stroke="#A27B4E" strokeWidth="2" strokeDasharray="5 6" />
      <text x="581" y="292" fontSize="13" fontWeight="700" fill="#7A5A35" textAnchor="middle">
        450 m
      </text>

      {/* terreno e pino do empreendimento */}
      <rect x="350" y="258" width="140" height="88" rx="6" fill="#273A93" />
      <g transform="translate(420 268)">
        <path d="M0 44 C-22 18 -30 6 -30 -10 a30 30 0 0 1 60 0 C30 6 22 18 0 44Z" fill="#273A93" stroke="#fff" strokeWidth="3" />
        <circle cy="-10" r="10" fill="#fff" />
      </g>
      <g transform="translate(420 462)">
        <rect x="-118" y="-20" width="236" height="36" rx="18" fill="#fff" />
        <text x="0" y="3" fontSize="16" fontWeight="700" fill="#273A93" textAnchor="middle">
          {nome}
        </text>
      </g>
      <Pontos pontos={pontos} />
    </svg>
  );
}

export function Mapa(props: Props) {
  const { pontos, nome, local = "da praia" } = props;
  if (props.tipo === "cidade") return <MapaCidade {...props} local={local} />;
  return (
    <svg viewBox="0 0 800 560" role="img" aria-label={`Mapa ilustrativo da localização do ${nome}, em ${local}`} className="h-auto w-full">
      <rect width="800" height="560" fill="#F1EDE5" />
      {/* mar */}
      <path d="M560 0 C600 60 640 110 650 170 C665 260 620 330 585 420 C568 470 560 520 556 560 L800 560 L800 0 Z" fill="#CFE1E6" />
      <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9">
        <path d="M690 150c14-8 26-8 40 0s26 8 40 0" />
        <path d="M670 250c14-8 26-8 40 0s26 8 40 0" />
        <path d="M650 350c14-8 26-8 40 0s26 8 40 0" />
        <path d="M640 460c14-8 26-8 40 0s26 8 40 0" />
      </g>
      {/* areia */}
      <path d="M612 150 C650 215 640 300 600 372 C575 425 560 490 552 560 L520 560 C530 490 548 420 572 366 C606 296 616 222 588 164 Z" fill="#E7D9BE" />
      {/* mata e costeira */}
      <path d="M0 0 L560 0 C596 54 622 96 612 150 L588 164 C560 150 520 150 470 138 C380 118 300 150 220 130 C140 110 60 140 0 120 Z" fill="#CBD9C6" />
      {/* quadras */}
      <g stroke="#fff" strokeWidth="9" strokeLinecap="round" fill="none">
        <path d="M60 250 L470 250" />
        <path d="M40 330 L500 330" />
        <path d="M30 410 L520 410" />
        <path d="M30 490 L510 490" />
        <path d="M150 180 L130 560" />
        <path d="M270 180 L250 560" />
        <path d="M500 330 L572 366" strokeWidth="6" />
        <path d="M520 410 L560 428" strokeWidth="6" />
      </g>
      {/* rodovia */}
      <path d="M352 560 C372 440 400 320 440 230 C470 170 540 150 612 150" fill="none" stroke="#B9B2A4" strokeWidth="18" strokeLinecap="round" />
      <path d="M352 560 C372 440 400 320 440 230 C470 170 540 150 612 150" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="10 12" />
      <text x="372" y="476" transform="rotate(-78 372 476)" fontSize="14" fontWeight="600" letterSpacing="2" fill="#55585F" textAnchor="middle">
        ROD. RIO-SANTOS
      </text>
      <text x="700" y="60" fontSize="13" fontWeight="600" letterSpacing="3" fill="#4D7483" textAnchor="middle">
        OCEANO ATLÂNTICO
      </text>

      {/* terreno e pino do empreendimento */}
      <rect x="440" y="428" width="56" height="44" rx="4" fill="#273A93" />
      <g transform="translate(468 392)">
        <path d="M0 44 C-22 18 -30 6 -30 -10 a30 30 0 0 1 60 0 C30 6 22 18 0 44Z" fill="#273A93" stroke="#fff" strokeWidth="3" />
        <circle cy="-10" r="10" fill="#fff" />
      </g>
      <g transform="translate(262 372)">
        <rect x="-108" y="-20" width="216" height="36" rx="18" fill="#fff" />
        <text x="0" y="3" fontSize="16" fontWeight="700" fill="#273A93" textAnchor="middle">
          {nome}
        </text>
      </g>

      {pontos.map((p) => (
        <g key={p.n} transform={`translate(${p.x} ${p.y})`}>
          <circle r="18" fill="#fff" stroke="#A27B4E" strokeWidth="2" />
          <text y="6" fontSize="17" fontWeight="700" fill="#2A2C33" textAnchor="middle">
            {p.n}
          </text>
        </g>
      ))}
    </svg>
  );
}
