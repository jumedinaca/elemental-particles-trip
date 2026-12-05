"use client";

import { useState } from "react";
import { getParticle } from "@/data/particles";

const generations = ["1.ª", "2.ª", "3.ª"];

const groups = [
  {
    id: "quarks",
    title: "Quarks",
    subtitle: "6 sabores",
    color: "violet",
    rows: [
      ["u", "c", "t"],
      ["d", "s", "b"],
    ],
  },
  {
    id: "leptones",
    title: "Leptones",
    subtitle: "6 sabores",
    color: "cyan",
    rows: [
      ["e", "mu", "tau"],
      ["ve", "vmu", "vtau"],
    ],
  },
];

const bosonIds = ["gamma", "gluon", "W", "Z", "H"];

function ParticleButton({ particle, selectedId, onSelect }) {
  return (
    <button
      type="button"
      className={`sm-particle ${particle.color} ${selectedId === particle.id ? "selected" : ""}`}
      onClick={() => onSelect(particle.id)}
      aria-pressed={selectedId === particle.id}
      aria-label={`Ver ${particle.name}`}
    >
      <strong>{particle.symbol}</strong>
      <span>{particle.name}</span>
    </button>
  );
}

export default function StandardModel() {
  const [selectedId, setSelectedId] = useState("u");
  const selected = getParticle(selectedId);

  return (
    <div className="sm-wrap">
      <div className="sm-chart">
        <div className="sm-main">
          <div className="sm-tag">
            <span className="dot violet" /> FERMIONES · LA MATERIA
          </div>

          {groups.map((group) => (
            <section className={`sm-group ${group.color}`} key={group.id} aria-label={group.title}>
              <div className="sm-group-head">
                <h3>{group.title}</h3>
                <span>{group.subtitle}</span>
              </div>
              <div className="sm-gen-row" aria-hidden="true">
                {generations.map((generation) => (
                  <span key={generation}>{generation}</span>
                ))}
              </div>
              <div className="sm-grid">
                {group.rows.flat().map((id) => (
                  <ParticleButton
                    key={id}
                    particle={getParticle(id)}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="sm-side">
          <div className="sm-tag">
            <span className="dot gold" /> BOSONES · LAS FUERZAS
          </div>
          <section className="sm-group gold" aria-label="Bosones">
            <div className="sm-group-head">
              <h3>Bosones</h3>
              <span>mediadores</span>
            </div>
            <div className="sm-bosons">
              {bosonIds.map((id) => (
                <ParticleButton
                  key={id}
                  particle={getParticle(id)}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                />
              ))}
            </div>
            <p className="sm-side-note">
              El Higgs no media una fuerza: es la excitación del campo que da masa
              a las partículas.
            </p>
          </section>
        </div>
      </div>

      <div className="sm-detail" aria-live="polite">
        <div className={`sm-detail-symbol ${selected.color}`}>{selected.symbol}</div>
        <div className="sm-detail-body">
          <p className="detail-kicker">
            {selected.family.toUpperCase()}
            {selected.generation
              ? ` · GENERACIÓN ${selected.generation}`
              : selected.id === "H"
                ? " · CAMPO DE HIGGS"
                : " · MEDIADOR"}
          </p>
          <h3>{selected.name}</h3>
          <p className="sm-detail-copy">{selected.detail}</p>
          <dl className="sm-stats">
            <div>
              <dt>Masa</dt>
              <dd>{selected.mass}</dd>
            </div>
            <div>
              <dt>Carga</dt>
              <dd>{selected.charge}</dd>
            </div>
            <div>
              <dt>Espín</dt>
              <dd>{selected.spin}</dd>
            </div>
          </dl>
          <p className="sm-fact">
            <span>Dato curioso</span> {selected.fact}
          </p>
        </div>
      </div>

      <div className="sm-legend">
        <span><i className="dot violet" /> Quarks: sienten la fuerza fuerte</span>
        <span><i className="dot cyan" /> Leptones: no sienten la fuerza fuerte</span>
        <span><i className="dot gold" /> Bosones: transmiten interacciones</span>
      </div>
      <p className="sm-note">
        Los colores son una ayuda visual, no representan la carga de color de los
        quarks. Las 12 partículas de la izquierda son fermiones; los bosones de la
        derecha tienen espín entero.
      </p>
    </div>
  );
}
