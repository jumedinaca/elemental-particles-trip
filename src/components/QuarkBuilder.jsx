"use client";

import { useState } from "react";

const QUARKS = {
  u: { symbol: "u", name: "up", charge: 2, label: "+2/3" },
  d: { symbol: "d", name: "down", charge: -1, label: "−1/3" },
};

function formatCharge(thirds) {
  if (thirds === 0) return "0";
  const sign = thirds > 0 ? "+" : "−";
  const absolute = Math.abs(thirds);
  if (absolute % 3 === 0) return `${sign}${absolute / 3}`;
  return `${sign}${absolute}/3`;
}

function identify(quarks) {
  const key = quarks.map((quark) => quark).sort().join("");
  if (quarks.length === 0) {
    return {
      name: "Empieza a construir",
      type: "Sin partículas",
      text: "Añade tres quarks para formar un protón, un neutrón o una partícula más exótica.",
    };
  }
  if (quarks.length < 3) {
    return {
      name: "Hadrón incompleto",
      type: "Los quarks libres no se observan",
      text: "Los quarks siempre aparecen confinados en grupos. Para un barión necesitas tres; para un mesón, un quark y un antiquark.",
    };
  }
  if (key === "duu") {
    return {
      name: "Protón",
      type: "Barión · uud",
      text: "Dos quarks up y uno down dan carga +1. El protón es estable y forma parte de todos los núcleos atómicos.",
    };
  }
  if (key === "ddu") {
    return {
      name: "Neutrón",
      type: "Barión · udd",
      text: "Un quark up y dos down dan carga 0. Libre, el neutrón se desintegra en unos 15 minutos; dentro del núcleo puede ser estable.",
    };
  }
  if (key === "uuu") {
    return {
      name: "Delta⁺⁺ (Δ⁺⁺)",
      type: "Resonancia · uuu",
      text: "Tres quarks up dan carga +2. Es una partícula muy inestable que dura una fracción minúscula de segundo.",
    };
  }
  return {
    name: "Delta⁻ (Δ⁻)",
    type: "Resonancia · ddd",
    text: "Tres quarks down dan carga −1. Como la Δ⁺⁺, es una resonancia inestable que decae rápidamente.",
  };
}

export default function QuarkBuilder() {
  const [quarks, setQuarks] = useState(["u", "u", "d"]);
  const totalThirds = quarks.reduce((total, quark) => total + QUARKS[quark].charge, 0);
  const result = identify(quarks);

  function addQuark(quark) {
    setQuarks((current) => (current.length < 3 ? [...current, quark] : current));
  }

  function removeQuark() {
    setQuarks((current) => current.slice(0, -1));
  }

  return (
    <div className="builder">
      <div className="builder-stage">
        <div className="builder-label">TU HADRÓN</div>
        <div className="builder-slots">
          {[0, 1, 2].map((slot) => {
            const quark = quarks[slot];
            return (
              <div
                key={slot}
                className={quark ? `builder-slot filled ${quark === "u" ? "up" : "down"}` : "builder-slot"}
              >
                {quark ? (
                  <>
                    <strong>{QUARKS[quark].symbol}</strong>
                    <span>{QUARKS[quark].label}</span>
                  </>
                ) : (
                  <span className="slot-empty">?</span>
                )}
              </div>
            );
          })}
        </div>

        <div className="builder-add">
          <button
            type="button"
            className="quark-button up"
            onClick={() => addQuark("u")}
            disabled={quarks.length >= 3}
          >
            <strong>u</strong> Añadir up
          </button>
          <button
            type="button"
            className="quark-button down"
            onClick={() => addQuark("d")}
            disabled={quarks.length >= 3}
          >
            <strong>d</strong> Añadir down
          </button>
        </div>

        <div className="builder-tools">
          <button type="button" className="text-button" onClick={removeQuark} disabled={quarks.length === 0}>
            ← Quitar último
          </button>
          <button type="button" className="text-button" onClick={() => setQuarks([])} disabled={quarks.length === 0}>
            Reiniciar
          </button>
        </div>

        <div className="builder-presets">
          <span>Prueba:</span>
          <button type="button" onClick={() => setQuarks(["u", "u", "d"])}>Protón</button>
          <button type="button" onClick={() => setQuarks(["u", "d", "d"])}>Neutrón</button>
          <button type="button" onClick={() => setQuarks(["u", "u", "u"])}>Δ⁺⁺</button>
          <button type="button" onClick={() => setQuarks(["d", "d", "d"])}>Δ⁻</button>
        </div>
      </div>

      <div className="builder-result" aria-live="polite">
        <p className="builder-kicker">{result.type}</p>
        <h3>{result.name}</h3>
        <p className="builder-copy">{result.text}</p>

        <div className="charge-meter">
          <div className="charge-meter-head">
            <span>Carga eléctrica total</span>
            <strong className={totalThirds === 0 ? "zero" : "charged"}>
              {formatCharge(totalThirds)} e
            </strong>
          </div>
          <div className="charge-meter-bar">
            <span
              className={totalThirds >= 0 ? "charge-fill positive" : "charge-fill negative"}
              style={{
                width: `${Math.min(100, (Math.abs(totalThirds) / 6) * 100)}%`,
              }}
            />
          </div>
          <p className="charge-hint">
            Cada up aporta +2/3 y cada down, −1/3. La carga del protón es +1; la del neutrón, 0.
          </p>
        </div>

        <div className="builder-note">
          <strong>Confinamiento</strong>
          <p>
            La fuerza fuerte crece al separar los quarks. Si intentas aislar uno, la
            energía se convierte en nuevos quarks: por eso nunca vemos un quark solo.
          </p>
        </div>
      </div>
    </div>
  );
}
