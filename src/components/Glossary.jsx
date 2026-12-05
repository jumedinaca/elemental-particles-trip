"use client";

import { useState } from "react";

const terms = [
  {
    id: "atomo",
    term: "Átomo",
    definition:
      "La unidad básica de un elemento químico. Está formado por un núcleo de protones y neutrones, rodeado por electrones.",
  },
  {
    id: "nucleo",
    term: "Núcleo atómico",
    definition:
      "La región central del átomo, donde se concentran protones y neutrones. Contiene más del 99,9 % de la masa del átomo.",
  },
  {
    id: "electron",
    term: "Electrón",
    definition:
      "Leptón cargado negativamente que orbita el núcleo. Es una partícula fundamental y estable; determina la química de los átomos.",
  },
  {
    id: "quark",
    term: "Quark",
    definition:
      "Partícula fundamental que forma protones y neutrones. Hay seis sabores: up, down, charm, strange, top y bottom. Nunca se observa libre.",
  },
  {
    id: "lepton",
    term: "Leptón",
    definition:
      "Familia de fermiones que no sienten la fuerza fuerte. Incluye al electrón, al muón, al tau y a sus tres neutrinos.",
  },
  {
    id: "fermion",
    term: "Fermión",
    definition:
      "Partícula con espín semientero (1/2, 3/2…). Obedece el principio de exclusión de Pauli, por eso la materia ocupa espacio. Quarks y leptones son fermiones.",
  },
  {
    id: "boson",
    term: "Bosón",
    definition:
      "Partícula con espín entero (0, 1, 2…). Puede compartir el mismo estado cuántico. Los bosones transmiten las interacciones; el Higgs es un bosón especial.",
  },
  {
    id: "hadron",
    term: "Hadrón",
    definition:
      "Partícula compuesta por quarks unidos por la fuerza fuerte. Los bariones tienen tres quarks (protón, neutrón) y los mesones, un quark y un antiquark.",
  },
  {
    id: "neutrino",
    term: "Neutrino",
    definition:
      "Leptón sin carga eléctrica y con una masa diminuta. Interactúa solo mediante la fuerza débil y la gravedad, por lo que atraviesa la materia casi sin dejar rastro.",
  },
  {
    id: "antimateria",
    term: "Antimateria",
    definition:
      "Materia formada por antipartículas, que tienen la misma masa que sus partículas pero carga opuesta. Al encontrarse, materia y antimateria se aniquilan y liberan energía.",
  },
  {
    id: "modelo",
    term: "Modelo Estándar",
    definition:
      "La teoría que describe las partículas fundamentales y tres de las cuatro interacciones: electromagnética, débil y fuerte. No incluye la gravedad.",
  },
  {
    id: "interaccion",
    term: "Interacción fundamental",
    definition:
      "Una de las cuatro formas básicas en que las partículas se influyen: fuerte, electromagnética, débil y gravitatoria.",
  },
  {
    id: "espin",
    term: "Espín",
    definition:
      "Una propiedad cuántica parecida a un momento angular interno. No significa que la partícula gire literalmente, pero se comporta como si tuviera una orientación.",
  },
  {
    id: "color",
    term: "Carga de color",
    definition:
      "Propiedad de los quarks y gluones que origina la fuerza fuerte. No tiene nada que ver con el color visible: es solo un nombre para tres tipos de carga.",
  },
  {
    id: "higgs",
    term: "Campo de Higgs",
    definition:
      "Campo que impregna todo el universo. Las partículas que interactúan con él adquieren masa. El bosón de Higgs es su excitación observable.",
  },
  {
    id: "ev",
    term: "eV, MeV y GeV",
    definition:
      "Unidades de energía muy pequeñas. En física de partículas se usan para expresar masa mediante E = mc². Un protón equivale a unos 938 MeV/c².",
  },
  {
    id: "confinamiento",
    term: "Confinamiento",
    definition:
      "El hecho de que los quarks nunca aparezcan aislados. La fuerza fuerte crece al separarlos y la energía acaba creando nuevos quarks.",
  },
  {
    id: "oscuras",
    term: "Materia y energía oscuras",
    definition:
      "Componentes del universo que no emiten luz y que aún no entendemos. La materia oscura supone cerca del 27 % del cosmos; la energía oscura, alrededor del 68 %.",
  },
  {
    id: "acelerador",
    term: "Acelerador de partículas",
    definition:
      "Máquina que acelera partículas a velocidades cercanas a la de la luz y las hace chocar. Así se crean partículas pesadas que no existen en condiciones normales.",
  },
];

export default function Glossary() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState("quark");

  const normalized = query.trim().toLowerCase();
  const filtered = terms.filter(
    (item) =>
      item.term.toLowerCase().includes(normalized) ||
      item.definition.toLowerCase().includes(normalized)
  );

  return (
    <div className="glossary">
      <div className="glossary-search">
        <label htmlFor="glossary-input">Busca un término</label>
        <div className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            id="glossary-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ej.: neutrino, quark, Higgs…"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Borrar búsqueda">
              ✕
            </button>
          )}
        </div>
        <span className="glossary-count">
          {filtered.length} de {terms.length} términos
        </span>
      </div>

      {filtered.length === 0 ? (
        <p className="glossary-empty">
          No encontramos ese término. Prueba con «quark», «masa» o «neutrino».
        </p>
      ) : (
        <div className="glossary-list">
          {filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div className={isOpen ? "glossary-item open" : "glossary-item"} key={item.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`glossary-${item.id}`}
                  >
                    <span>{item.term}</span>
                    <span className="glossary-toggle" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <div
                  id={`glossary-${item.id}`}
                  className="glossary-answer"
                  hidden={!isOpen}
                >
                  <p>{item.definition}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
