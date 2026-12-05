export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-glow" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 20 }, (_, index) => (
          <i
            key={index}
            className="hero-particle"
            style={{
              top: `${(index * 37) % 90 + 4}%`,
              left: `${(index * 53) % 94 + 3}%`,
              animationDelay: `${(index % 7) * 0.7}s`,
              animationDuration: `${7 + (index % 5)}s`,
            }}
          />
        ))}
      </div>
      <div className="hero-content">
        <p className="eyebrow">
          <span className="eyebrow-line" /> EXPLORANDO LO INVISIBLE
        </p>
        <h1>
          Todo comienza
          <br />
          con <span>algo pequeño.</span>
        </h1>
        <p className="hero-copy">
          Un viaje al interior de la materia para descubrir las partículas que
          construyen nuestro universo. Sin laboratorio, sin fórmulas: solo curiosidad.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="#materia">
            Comienza a explorar <span>↓</span>
          </a>
          <a className="ghost-button" href="#modelo">
            Ver el mapa de partículas
          </a>
        </div>
        <div className="hero-meta">
          <span className="pulse-dot" /> UNA EXPLORACIÓN POR LA FÍSICA DE PARTÍCULAS
        </div>
      </div>
      <div className="atom-art" aria-hidden="true">
        <div className="orbit orbit-one">
          <i />
        </div>
        <div className="orbit orbit-two">
          <i />
        </div>
        <div className="orbit orbit-three">
          <i />
        </div>
        <div className="nucleus">
          <span>✳</span>
        </div>
        <div className="particle-label label-one">
          QUARKS <b>·</b> LEPTONES
        </div>
        <div className="particle-label label-two">10⁻¹⁸ m</div>
      </div>
      <div className="hero-bottom">
        <span>01 / 12</span>
        <span>DESLIZA PARA DESCUBRIR</span>
        <span>↓</span>
      </div>
    </section>
  );
}
