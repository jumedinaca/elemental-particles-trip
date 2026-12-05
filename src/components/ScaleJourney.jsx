"use client";

import { useState } from "react";

const levels = [
  {
    id: "persona",
    scale: "≈ 1,7 metros",
    title: "Tú",
    text: "Una persona está formada por billones de células. Cada célula contiene miles de moléculas y cada molécula, a su vez, está hecha de átomos. Empecemos por lo que podemos ver.",
    note: "Escala cotidiana",
  },
  {
    id: "celula",
    scale: "≈ 20 micrómetros",
    title: "Una célula",
    text: "Las células son las unidades básicas de la vida. Dentro de ellas, moléculas como el ADN, las proteínas y el agua se organizan en estructuras extraordinariamente complejas.",
    note: "Necesitas un microscopio",
  },
  {
    id: "atomo",
    scale: "≈ 10⁻¹⁰ metros",
    title: "Un átomo",
    text: "El átomo es la unidad básica de un elemento químico. Es casi todo espacio vacío: si su núcleo fuera una canica de 1 cm, el átomo completo mediría unos 100 metros.",
    note: "Aquí termina la química clásica",
  },
  {
    id: "nucleo",
    scale: "≈ 10⁻¹⁴ metros",
    title: "El núcleo",
    text: "En el centro del átomo está el núcleo, formado por protones y neutrones. Aunque ocupa una parte diminuta del volumen, concentra más del 99,9 % de la masa del átomo.",
    note: "Protones + neutrones",
  },
  {
    id: "proton",
    scale: "≈ 10⁻¹⁵ metros",
    title: "Un protón",
    text: "Los protones y neutrones no son partículas elementales. Están formados por quarks unidos por la fuerza fuerte, la interacción más intensa de la naturaleza.",
    note: "Dos quarks up y uno down",
  },
  {
    id: "quark",
    scale: "< 10⁻¹⁸ metros",
    title: "Quarks y electrones",
    text: "Aquí llegamos al límite de lo que conocemos. Quarks y leptones son partículas fundamentales: hasta donde hemos podido comprobar, no tienen nada dentro. Son los ladrillos últimos del Modelo Estándar.",
    note: "Sin estructura interna conocida",
  },
];

function polar(cx, cy, radius, angle) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(radians),
    y: cy + radius * Math.sin(radians),
  };
}

function ScaleVisual({ id }) {
  if (id === "persona") {
    return (
      <svg viewBox="0 0 320 320" className="scale-svg" role="img" aria-label="Silueta de una persona">
        <circle cx="160" cy="60" r="23" fill="none" stroke="#f4f6ff" strokeWidth="2.5" />
        <path
          d="M160 86v80M160 112l-42 30M160 112l42 30M160 166l-30 64M160 166l30 64"
          fill="none"
          stroke="#6de6ed"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line x1="36" y1="294" x2="284" y2="294" stroke="#9ba6bd" strokeDasharray="4 6" opacity=".55" />
        <text x="160" y="286" textAnchor="middle" fill="#9ba6bd" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1">
          1,7 m
        </text>
      </svg>
    );
  }

  if (id === "celula") {
    return (
      <svg viewBox="0 0 320 320" className="scale-svg" role="img" aria-label="Célula con núcleo y orgánulos">
        <circle cx="160" cy="160" r="112" fill="rgba(109,230,237,.04)" stroke="#6de6ed" strokeWidth="1.4" opacity=".7" />
        <circle cx="160" cy="160" r="40" fill="rgba(182,160,255,.14)" stroke="#b6a0ff" strokeWidth="1.4" />
        <circle cx="160" cy="160" r="14" fill="rgba(182,160,255,.3)" stroke="#b6a0ff" strokeWidth="1" />
        {[
          [110, 110], [210, 116], [104, 210], [218, 204], [160, 88],
          [160, 236], [84, 160], [238, 158], [128, 246], [202, 66],
        ].map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 6 : 4} fill="#6de6ed" opacity=".65" />
        ))}
        <path
          d="M88 196c18-16 34 14 52-2s34 12 52-4 32 8 40-6"
          fill="none"
          stroke="#b6a0ff"
          strokeWidth="1.2"
          opacity=".5"
        />
      </svg>
    );
  }

  if (id === "atomo") {
    return (
      <svg viewBox="0 0 320 320" className="scale-svg" role="img" aria-label="Átomo con núcleo y órbitas de electrones">
        {[0, 60, 120].map((rotation) => (
          <g key={rotation} transform={`rotate(${rotation} 160 160)`}>
            <ellipse cx="160" cy="160" rx="120" ry="42" fill="none" stroke="#80a5db" strokeWidth="1" opacity=".5" />
            <circle cx="280" cy="160" r="6" fill="#6de6ed" />
          </g>
        ))}
        <circle cx="160" cy="160" r="15" fill="rgba(246,206,120,.16)" stroke="#f6ce78" strokeWidth="1.2" />
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const point = polar(160, 160, 7, angle);
          return <circle key={angle} cx={point.x} cy={point.y} r="2.6" fill="#b6a0ff" />;
        })}
        <text x="160" y="300" textAnchor="middle" fill="#9ba6bd" fontSize="10" fontFamily="DM Mono, monospace">
          núcleo + electrones
        </text>
      </svg>
    );
  }

  if (id === "nucleo") {
    const nucleons = Array.from({ length: 13 }, (_, index) => {
      const point = polar(160, 160, index < 6 ? 34 : 68, index * 28);
      return { ...point, proton: index % 2 === 0 };
    });
    return (
      <svg viewBox="0 0 320 320" className="scale-svg" role="img" aria-label="Núcleo atómico con protones y neutrones">
        <circle cx="160" cy="160" r="104" fill="rgba(246,206,120,.035)" stroke="#f6ce78" strokeWidth="1" strokeDasharray="3 7" opacity=".6" />
        {nucleons.map((nucleon, index) => (
          <circle
            key={index}
            cx={nucleon.x}
            cy={nucleon.y}
            r="15"
            fill={nucleon.proton ? "rgba(246,206,120,.22)" : "rgba(182,160,255,.22)"}
            stroke={nucleon.proton ? "#f6ce78" : "#b6a0ff"}
            strokeWidth="1.2"
          />
        ))}
        <text x="34" y="60" fill="#f6ce78" fontSize="11" fontFamily="DM Mono, monospace">● protón</text>
        <text x="34" y="80" fill="#b6a0ff" fontSize="11" fontFamily="DM Mono, monospace">● neutrón</text>
      </svg>
    );
  }

  if (id === "proton") {
    return (
      <svg viewBox="0 0 320 320" className="scale-svg" role="img" aria-label="Protón formado por dos quarks up y uno down">
        <circle cx="160" cy="160" r="116" fill="rgba(109,230,237,.03)" stroke="#6de6ed" strokeWidth="1" strokeDasharray="3 7" opacity=".55" />
        <path
          d="M124 138c20-24 52 24 72 0M126 190c20 24 52-24 72 0M148 120c18 22-18 50 0 70"
          fill="none"
          stroke="#6de6ed"
          strokeWidth="1.3"
          opacity=".55"
        />
        <circle cx="116" cy="158" r="30" fill="rgba(182,160,255,.16)" stroke="#b6a0ff" strokeWidth="1.5" />
        <text x="116" y="166" textAnchor="middle" fill="#b6a0ff" fontSize="26" fontWeight="700">u</text>
        <circle cx="204" cy="158" r="30" fill="rgba(182,160,255,.16)" stroke="#b6a0ff" strokeWidth="1.5" />
        <text x="204" y="166" textAnchor="middle" fill="#b6a0ff" fontSize="26" fontWeight="700">u</text>
        <circle cx="160" cy="218" r="30" fill="rgba(109,230,237,.16)" stroke="#6de6ed" strokeWidth="1.5" />
        <text x="160" y="227" textAnchor="middle" fill="#6de6ed" fontSize="26" fontWeight="700">d</text>
        <text x="160" y="58" textAnchor="middle" fill="#9ba6bd" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1">
          protón · carga +1
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 320" className="scale-svg" role="img" aria-label="Partículas fundamentales sin estructura interna">
      <circle cx="160" cy="160" r="112" fill="none" stroke="#b6a0ff" strokeWidth="1" strokeDasharray="3 8" opacity=".45" />
      <circle cx="112" cy="140" r="17" fill="rgba(182,160,255,.2)" stroke="#b6a0ff" strokeWidth="1.4" />
      <text x="112" y="146" textAnchor="middle" fill="#b6a0ff" fontSize="16" fontWeight="700">u</text>
      <circle cx="204" cy="132" r="17" fill="rgba(109,230,237,.2)" stroke="#6de6ed" strokeWidth="1.4" />
      <text x="204" y="138" textAnchor="middle" fill="#6de6ed" fontSize="15" fontWeight="700">e⁻</text>
      <circle cx="166" cy="214" r="17" fill="rgba(246,206,120,.2)" stroke="#f6ce78" strokeWidth="1.4" />
      <text x="166" y="220" textAnchor="middle" fill="#f6ce78" fontSize="16" fontWeight="700">d</text>
      <text x="160" y="292" textAnchor="middle" fill="#9ba6bd" fontSize="10" fontFamily="DM Mono, monospace">
        ¿hay algo más pequeño?
      </text>
      <text x="160" y="70" textAnchor="middle" fill="#9ba6bd" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1">
        sin estructura interna conocida
      </text>
    </svg>
  );
}

export default function ScaleJourney() {
  const [index, setIndex] = useState(0);
  const level = levels[index];

  function move(direction) {
    setIndex((current) =>
      Math.min(levels.length - 1, Math.max(0, current + direction))
    );
  }

  return (
    <div className="scale-card">
      <div className="scale-visual">
        <span className="scale-badge">{level.scale}</span>
        <div className="scale-visual-inner" key={level.id}>
          <ScaleVisual id={level.id} />
        </div>
        <span className="scale-hint">Desliza para hacer zoom en la materia</span>
      </div>

      <div className="scale-info">
        <p className="scale-step">
          ESCALA {String(index + 1).padStart(2, "0")} / {String(levels.length).padStart(2, "0")}
        </p>
        <span className="scale-note">{level.note}</span>
        <h3>{level.title}</h3>
        <p className="scale-text">{level.text}</p>

        <div className="scale-control">
          <button
            type="button"
            className="scale-arrow"
            onClick={() => move(-1)}
            disabled={index === 0}
            aria-label="Escala anterior"
          >
            ←
          </button>
          <input
            type="range"
            min="0"
            max={levels.length - 1}
            step="1"
            value={index}
            onChange={(event) => setIndex(Number(event.target.value))}
            aria-label="Nivel de zoom: de una persona a los quarks"
          />
          <button
            type="button"
            className="scale-arrow"
            onClick={() => move(1)}
            disabled={index === levels.length - 1}
            aria-label="Siguiente escala"
          >
            →
          </button>
        </div>

        <div className="scale-dots" role="group" aria-label="Escalas de la materia">
          {levels.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={itemIndex === index}
              aria-label={`Ir a ${item.title}`}
              className={itemIndex === index ? "scale-dot active" : "scale-dot"}
              onClick={() => setIndex(itemIndex)}
            />
          ))}
        </div>
        <p className="scale-disclaimer">
          Las distancias son aproximadas y las ilustraciones, conceptuales.
        </p>
      </div>
    </div>
  );
}
