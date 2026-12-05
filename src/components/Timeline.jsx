const milestones = [
  {
    year: "1897",
    title: "Se descubre el electrón",
    text: "J. J. Thomson demuestra que los rayos catódicos son partículas con carga negativa. Es la primera partícula subatómica conocida.",
  },
  {
    year: "1911",
    title: "El núcleo atómico",
    text: "Rutherford descubre que la mayor parte de la masa del átomo está concentrada en un núcleo diminuto y positivo.",
  },
  {
    year: "1930",
    title: "La hipótesis del neutrino",
    text: "Wolfgang Pauli propone una partícula invisible para explicar la energía que parecía perderse en la desintegración beta.",
  },
  {
    year: "1932",
    title: "Neutrón y positrón",
    text: "James Chadwick descubre el neutrón. Ese mismo año, Carl Anderson detecta el positrón, la antipartícula del electrón.",
  },
  {
    year: "1956",
    title: "El neutrino se deja ver",
    text: "Clyde Cowan y Frederick Reines detectan neutrinos producidos por un reactor nuclear. Pauli había acertado 26 años después.",
  },
  {
    year: "1964",
    title: "El modelo de quarks",
    text: "Murray Gell-Mann y George Zweig proponen que protones y neutrones están formados por quarks, unas partículas aún no observadas.",
  },
  {
    year: "1974",
    title: "Aparece el quark charm",
    text: "El descubrimiento de la partícula J/ψ confirma la existencia del quark charm y refuerza el modelo de quarks.",
  },
  {
    year: "1983",
    title: "Los bosones W y Z",
    text: "El CERN anuncia el descubrimiento de los bosones W y Z, los mediadores de la fuerza débil predichos por la teoría.",
  },
  {
    year: "2012",
    title: "El bosón de Higgs",
    text: "El LHC confirma la existencia del bosón de Higgs, la pieza que faltaba para explicar cómo las partículas adquieren masa.",
  },
];

export default function Timeline() {
  return (
    <ol className="timeline">
      {milestones.map((milestone) => (
        <li className="timeline-item" key={milestone.year}>
          <div className="timeline-year">{milestone.year}</div>
          <div className="timeline-marker" aria-hidden="true" />
          <div className="timeline-content">
            <h3>{milestone.title}</h3>
            <p>{milestone.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
