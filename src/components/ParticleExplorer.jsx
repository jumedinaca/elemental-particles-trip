"use client";

import { useState } from "react";
import { fermions } from "@/data/particles";

const filters = [
  { id: "Todas", label: "Todas las familias" },
  { id: "Quark", label: "Quarks" },
  { id: "Leptón", label: "Leptones" },
];

function familyLabel(particle) {
  return particle.family === "Leptón" ? "LEPTÓN" : "QUARK";
}

export default function ParticleExplorer() {
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [selectedId, setSelectedId] = useState(null);

  const visibleParticles =
    activeFilter === "Todas"
      ? fermions
      : fermions.filter((particle) => particle.family === activeFilter);

  const selected = fermions.find((particle) => particle.id === selectedId);

  return (
    <>
      <div className="filter-row" aria-label="Filtrar partículas por familia">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={activeFilter === filter.id ? "filter active" : "filter"}
            onClick={() => setActiveFilter(filter.id)}
            aria-pressed={activeFilter === filter.id}
          >
            {filter.label}
          </button>
        ))}
        <span className="filter-count">
          {activeFilter === "Todas" ? "12 fermiones" : `${visibleParticles.length} ${activeFilter === "Quark" ? "quarks" : "leptones"}`}
        </span>
      </div>

      <div className="particle-grid">
        {visibleParticles.map((particle) => (
          <button
            type="button"
            key={particle.id}
            className={`particle-card ${particle.color} ${selectedId === particle.id ? "selected" : ""}`}
            onClick={() => setSelectedId(particle.id)}
            aria-pressed={selectedId === particle.id}
            aria-label={`Ver ficha de ${particle.name}`}
          >
            <span className="card-top">
              <span>{familyLabel(particle)}</span>
              <span>
                {particle.generation ? `GEN ${particle.generation}` : "—"}
              </span>
            </span>
            <span className="particle-symbol">{particle.symbol}</span>
            <span className="particle-name">{particle.name}</span>
            <span className="particle-summary">{particle.summary}</span>
            <span className="particle-foot">
              <span>Carga {particle.charge}</span>
              <span className="card-link">Ficha →</span>
            </span>
          </button>
        ))}
      </div>

      <div className={selected ? "particle-detail open" : "particle-detail"} aria-live="polite">
        {selected ? (
          <>
            <div className={`detail-symbol ${selected.color}`}>{selected.symbol}</div>
            <div className="detail-body">
              <div className="detail-head">
                <div>
                  <p className="detail-kicker">
                    {familyLabel(selected)}
                    {selected.generation ? ` · GENERACIÓN ${selected.generation}` : ""}
                  </p>
                  <h3>{selected.name}</h3>
                </div>
                <button
                  type="button"
                  className="detail-close"
                  onClick={() => setSelectedId(null)}
                  aria-label="Cerrar ficha"
                >
                  ✕
                </button>
              </div>
              <p className="detail-copy">{selected.detail}</p>
              <dl className="detail-grid">
                <div>
                  <dt>Masa</dt>
                  <dd>{selected.mass}</dd>
                </div>
                <div>
                  <dt>Carga eléctrica</dt>
                  <dd>{selected.charge}</dd>
                </div>
                <div>
                  <dt>Espín</dt>
                  <dd>{selected.spin}</dd>
                </div>
                <div>
                  <dt>Familia</dt>
                  <dd>{selected.family}</dd>
                </div>
              </dl>
              <p className="detail-fact">
                <span>¿Sabías que…?</span> {selected.fact}
              </p>
            </div>
          </>
        ) : (
          <div className="detail-empty">
            <span className="detail-empty-mark">✳</span>
            <p>
              Toca cualquier tarjeta para abrir su ficha: masa, carga, espín y una
              curiosidad. Empieza por el electrón o el neutrino.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
