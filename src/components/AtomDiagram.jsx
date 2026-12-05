"use client";

import { useState } from "react";

const PROTONS = 6;
const NEUTRONS = 6;
const BASE_ELECTRONS = 6;

const ION_STATES = [
  {
    delta: 0,
    label: "Átomo neutro",
    charge: "0",
    text: "Hay 6 protones (+) y 6 electrones (−). Las cargas se compensan: el átomo de carbono es eléctricamente neutro.",
  },
  {
    delta: -1,
    label: "Ion positivo",
    charge: "+1",
    text: "El átomo perdió un electrón. Ahora hay más protones que electrones, así que su carga neta es positiva. Es un catión.",
  },
  {
    delta: 1,
    label: "Ion negativo",
    charge: "−1",
    text: "El átomo ganó un electrón extra. Ahora hay más electrones que protones, así que su carga neta es negativa. Es un anión.",
  },
];

function atomText(delta) {
  return ION_STATES.find((state) => state.delta === delta);
}

export default function AtomDiagram() {
  const [delta, setDelta] = useState(0);
  const electrons = BASE_ELECTRONS + delta;
  const state = atomText(delta);

  const electronsInner = Math.min(2, electrons);
  const electronsOuter = Math.max(0, electrons - 2);

  return (
    <div className="atom-card">
      <div className="atom-stage">
        <svg viewBox="0 0 360 360" className="atom-svg" role="img" aria-label={`Átomo de carbono con ${electrons} electrones`}>
          <ellipse cx="180" cy="180" rx="86" ry="34" fill="none" stroke="#6de6ed" strokeWidth="1" opacity=".4" />
          <ellipse cx="180" cy="180" rx="132" ry="54" fill="none" stroke="#6de6ed" strokeWidth="1" opacity=".3" />

          {Array.from({ length: electronsInner }, (_, index) => {
            const angle = (index / Math.max(1, electronsInner)) * 360 + 20;
            const rad = (angle * Math.PI) / 180;
            return (
              <circle
                key={`inner-${index}`}
                cx={180 + 86 * Math.cos(rad)}
                cy={180 + 34 * Math.sin(rad)}
                r="5"
                fill="#6de6ed"
              />
            );
          })}

          {Array.from({ length: electronsOuter }, (_, index) => {
            const angle = (index / Math.max(1, electronsOuter)) * 360 + 15;
            const rad = (angle * Math.PI) / 180;
            return (
              <circle
                key={`outer-${index}`}
                cx={180 + 132 * Math.cos(rad)}
                cy={180 + 54 * Math.sin(rad)}
                r="5.5"
                fill="#6de6ed"
              />
            );
          })}

          {Array.from({ length: PROTONS + NEUTRONS }, (_, index) => {
            const ring = index < 6 ? 22 : 42;
            const angle = (index * 137.5 * Math.PI) / 180;
            const x = 180 + ring * Math.cos(angle);
            const y = 180 + ring * Math.sin(angle);
            const proton = index % 2 === 0;
            return (
              <circle
                key={`nucleon-${index}`}
                cx={x}
                cy={y}
                r="12"
                fill={proton ? "rgba(246,206,120,.24)" : "rgba(182,160,255,.24)"}
                stroke={proton ? "#f6ce78" : "#b6a0ff"}
                strokeWidth="1.2"
              />
            );
          })}

          <text x="180" y="348" textAnchor="middle" fill="#9ba6bd" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="1">
            CARBONO · {PROTONS}p · {NEUTRONS}n · {electrons}e⁻
          </text>
        </svg>
        <div className="atom-legend">
          <span><i className="dot proton" /> Protón (+)</span>
          <span><i className="dot neutron" /> Neutrón (0)</span>
          <span><i className="dot electron" /> Electrón (−)</span>
        </div>
      </div>

      <div className="atom-info">
        <p className="eyebrow">EXPERIMENTA CON LA CARGA</p>
        <h3>Un átomo puede ganar o perder electrones</h3>
        <p className="atom-copy">{state.text}</p>

        <div className="ion-buttons" role="group" aria-label="Cambiar la carga del átomo">
          {ION_STATES.map((option) => (
            <button
              key={option.delta}
              type="button"
              className={delta === option.delta ? "ion-button active" : "ion-button"}
              onClick={() => setDelta(option.delta)}
              aria-pressed={delta === option.delta}
            >
              {option.label}
            </button>
          ))}
        </div>

        <dl className="atom-stats">
          <div>
            <dt>Protones</dt>
            <dd>{PROTONS}</dd>
          </div>
          <div>
            <dt>Neutrones</dt>
            <dd>{NEUTRONS}</dd>
          </div>
          <div>
            <dt>Electrones</dt>
            <dd>{electrons}</dd>
          </div>
          <div>
            <dt>Carga neta</dt>
            <dd className={delta === 0 ? "zero" : "charged"}>{state.charge}</dd>
          </div>
        </dl>

        <p className="atom-footnote">
          Cambiar el número de electrones convierte al átomo en un ion. Cambiar el
          número de protones, en cambio, lo convierte en otro elemento químico.
        </p>
      </div>
    </div>
  );
}
