const forces = [
  {
    id: "fuerte",
    name: "Interacción fuerte",
    tagline: "La que mantiene unido el núcleo",
    mediator: "Gluón (g)",
    range: "≈ 10⁻¹⁵ m",
    strength: "1",
    bar: 100,
    color: "violet",
    what:
      "Une a los quarks dentro de protones y neutrones, y mantiene unidos a los nucleones dentro del núcleo. Es la interacción más intensa de todas.",
    everyday:
      "Sin ella, los núcleos atómicos se desintegrarían y no existiría ninguno de los elementos de la tabla periódica.",
  },
  {
    id: "electromagnetica",
    name: "Interacción electromagnética",
    tagline: "La que gobierna la química y la luz",
    mediator: "Fotón (γ)",
    range: "Alcance infinito",
    strength: "≈ 1/137",
    bar: 58,
    color: "cyan",
    what:
      "Actúa entre partículas con carga eléctrica. Mantiene a los electrones alrededor del núcleo y es responsable de la luz, la electricidad y las reacciones químicas.",
    everyday:
      "Cuando tocas algo, en realidad sientes la repulsión entre los electrones de tus dedos y los del objeto.",
  },
  {
    id: "debil",
    name: "Interacción débil",
    tagline: "La que transforma unas partículas en otras",
    mediator: "Bosones W y Z",
    range: "≈ 10⁻¹⁸ m",
    strength: "≈ 10⁻⁶",
    bar: 32,
    color: "gold",
    what:
      "Permite que los quarks cambien de sabor y que los neutrones se conviertan en protones. Es fundamental en la desintegración radiactiva y en la fusión del Sol.",
    everyday:
      "Sin la interacción débil, el Sol no brillaría: no podría convertir hidrógeno en helio a la velocidad necesaria.",
  },
  {
    id: "gravedad",
    name: "Gravedad",
    tagline: "La que moldea el cosmos",
    mediator: "Gravitón (hipotético)",
    range: "Alcance infinito",
    strength: "≈ 10⁻³⁸",
    bar: 8,
    color: "muted",
    what:
      "Atrae a las masas y la energía. Es muy débil a escala de partículas, pero domina a gran escala: forma planetas, estrellas y galaxias.",
    everyday:
      "Es la razón por la que la Luna orbita la Tierra y por la que una manzana cae del árbol.",
    extra: "Fuera del Modelo Estándar",
  },
];

export default function Forces() {
  return (
    <div className="forces-wrap">
      <div className="forces-grid">
        {forces.map((force, index) => (
          <article className={`force-card ${force.color}`} key={force.id}>
            <div className="force-top">
              <span className="force-number">{String(index + 1).padStart(2, "0")}</span>
              {force.extra && <span className="force-extra">{force.extra}</span>}
            </div>
            <h3>{force.name}</h3>
            <p className="force-tagline">{force.tagline}</p>

            <div className="force-strength">
              <div className="force-strength-head">
                <span>Intensidad relativa</span>
                <strong>{force.strength}</strong>
              </div>
              <div className="force-bar" aria-hidden="true">
                <span style={{ width: `${force.bar}%` }} />
              </div>
            </div>

            <dl className="force-meta">
              <div>
                <dt>Mediador</dt>
                <dd>{force.mediator}</dd>
              </div>
              <div>
                <dt>Alcance</dt>
                <dd>{force.range}</dd>
              </div>
            </dl>

            <p className="force-what">{force.what}</p>

            <div className="force-everyday">
              <span>En tu día a día</span>
              <p>{force.everyday}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="forces-note">
        Las intensidades se comparan a escala logarítmica aproximada. La gravedad
        todavía no tiene una descripción cuántica confirmada y no forma parte del
        Modelo Estándar.
      </p>
    </div>
  );
}
