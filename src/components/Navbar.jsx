"use client";

import { useState } from "react";

const links = [
  ["La materia", "#materia"],
  ["Partículas", "#particulas"],
  ["Fuerzas", "#fuerzas"],
  ["Modelo Estándar", "#modelo"],
  ["Glosario", "#glosario"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="scroll-progress" aria-hidden="true" />
      <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
        <span className="brand-mark">✳</span> PARTÍCULAS<span className="brand-dot">.</span>
      </a>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="menu-principal"
      >
        {open ? "✕" : "☰"}
      </button>
      <nav
        id="menu-principal"
        className={open ? "nav-links open" : "nav-links"}
        aria-label="Navegación principal"
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-cta" href="#quiz" onClick={() => setOpen(false)}>
          Ponte a prueba <span>↗</span>
        </a>
      </nav>
    </header>
  );
}
