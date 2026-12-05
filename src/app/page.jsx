import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScaleJourney from "@/components/ScaleJourney";
import AtomDiagram from "@/components/AtomDiagram";
import ParticleExplorer from "@/components/ParticleExplorer";
import QuarkBuilder from "@/components/QuarkBuilder";
import Forces from "@/components/Forces";
import StandardModel from "@/components/StandardModel";
import Timeline from "@/components/Timeline";
import Glossary from "@/components/Glossary";
import Quiz from "@/components/Quiz";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#materia">
        Saltar al contenido
      </a>
      <Navbar />
      <main>
        <Hero />

        <section className="section-wrap intro" id="materia">
          <p className="eyebrow">01 · LA MATERIA</p>
          <h2>De tu mano hasta lo indivisible</h2>
          <p className="lead">
            Todo lo que ves —el agua, el aire, las estrellas y tú— está hecho de
            materia. Si pudieras hacer zoom una y otra vez, descubrirías que la
            materia tiene capas. Acompáñanos en este viaje de escalas.
          </p>
          <ScaleJourney />
          <div className="fact-strip">
            <div>
              <strong>10⁻¹⁸ m</strong>
              <span>la escala de las partículas fundamentales</span>
            </div>
            <div>
              <strong>12</strong>
              <span>fermiones forman toda la materia que conocemos</span>
            </div>
            <div>
              <strong>4</strong>
              <span>interacciones fundamentales; solo tres están en el Modelo Estándar</span>
            </div>
            <div>
              <strong>≈ 99,9 %</strong>
              <span>de la masa del átomo está concentrada en su núcleo</span>
            </div>
          </div>
        </section>

        <section className="section-band" id="atomo">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">02 · LA PRIMERA CAPA</p>
              <h2>El átomo: una pequeña ciudad vacía</h2>
              <p>
                Un átomo tiene un núcleo diminuto rodeado por electrones. Es casi
                todo espacio vacío: si el núcleo fuera una canica de un centímetro,
                el átomo mediría unos cien metros. En este modelo puedes jugar con
                la carga de un átomo de carbono.
              </p>
            </div>
            <AtomDiagram />
            <div className="callout">
              <span className="callout-mark">!</span>
              <p>
                <strong>Cambiar electrones no cambia el elemento.</strong> Un átomo
                de carbono con un electrón de más sigue siendo carbono: solo se ha
                convertido en un ion. Para cambiar de elemento hay que cambiar el
                número de protones.
              </p>
            </div>
          </div>
        </section>

        <section className="section-wrap particles-section" id="particulas">
          <div className="section-heading">
            <p className="eyebrow">03 · EL INVENTARIO DE LA NATURALEZA</p>
            <h2>Partículas elementales</h2>
            <p>
              Una partícula es elemental cuando no tiene una estructura interna
              conocida: no está hecha de nada más pequeño. En el Modelo Estándar,
              las partículas de materia se llaman fermiones y se dividen en dos
              familias: quarks y leptones. Cada familia tiene seis sabores
              organizados en tres generaciones. Toca cada tarjeta para abrir su
              ficha completa.
            </p>
          </div>
          <ParticleExplorer />
        </section>

        <section className="section-wrap deep-section" id="electrones">
          <div className="section-heading">
            <p className="eyebrow">04 · DOS PARTÍCULAS, DOS HISTORIAS</p>
            <h2>El electrón y el neutrino</h2>
            <p>
              Dos leptones muy distintos: uno construye la química de todo lo que
              vemos; el otro atraviesa el universo casi sin tocar nada.
            </p>
          </div>

          <div className="deep-grid">
            <article className="deep-card electron">
              <div className="deep-top">
                <span>LEPTÓN · GENERACIÓN 1</span>
                <span className="deep-symbol">e⁻</span>
              </div>
              <h3>El electrón</h3>
              <p className="deep-lead">El habitante más famoso del átomo.</p>
              <p className="deep-copy">
                Orbita el núcleo y es responsable de la química, la electricidad y
                buena parte de la luz que vemos. Es una partícula fundamental y
                estable: no está hecha de nada más pequeño.
              </p>
              <dl className="deep-stats">
                <div>
                  <dt>Carga</dt>
                  <dd>−1</dd>
                </div>
                <div>
                  <dt>Masa</dt>
                  <dd>9,11 × 10⁻³¹ kg</dd>
                </div>
                <div>
                  <dt>Espín</dt>
                  <dd>1/2</dd>
                </div>
                <div>
                  <dt>Estabilidad</dt>
                  <dd>Estable</dd>
                </div>
              </dl>
              <p className="analogy">
                <strong>Analogía:</strong> si el protón pesara como una sandía de
                5 kg, el electrón pesaría unos 3 gramos. Es unas 1 836 veces más
                ligero.
              </p>
              <p className="deep-foot">Descubierto por J. J. Thomson en 1897.</p>
            </article>

            <article className="deep-card neutrino">
              <div className="deep-top">
                <span>LEPTÓN · 3 SABORES</span>
                <span className="deep-symbol">ν</span>
              </div>
              <h3>El neutrino</h3>
              <p className="deep-lead">El fantasma de la materia.</p>
              <p className="deep-copy">
                No tiene carga eléctrica y su masa es tan pequeña que todavía no
                conocemos su valor exacto. Solo interactúa mediante la fuerza débil
                y la gravedad, así que atraviesa la materia casi sin dejar rastro.
              </p>
              <dl className="deep-stats">
                <div>
                  <dt>Carga</dt>
                  <dd>0</dd>
                </div>
                <div>
                  <dt>Masa</dt>
                  <dd>&lt; 1 eV/c²</dd>
                </div>
                <div>
                  <dt>Espín</dt>
                  <dd>1/2</dd>
                </div>
                <div>
                  <dt>Interacción</dt>
                  <dd>Débil y gravedad</dd>
                </div>
              </dl>
              <p className="analogy">
                <strong>Analogía:</strong> imagina una bola de bolos atravesando un
                espacio tan vacío que casi nunca choca con nada. Así viaja un
                neutrino a través de la Tierra.
              </p>
              <p className="deep-foot">
                Propuesto por Pauli en 1930; detectado en 1956.
              </p>
            </article>

            <article className="deep-card pauli">
              <div className="deep-top">
                <span>LA REGLA QUE SOSTIENE LA MATERIA</span>
                <span className="deep-symbol">½</span>
              </div>
              <h3>Fermiones: no se apilan</h3>
              <p className="deep-lead">El principio de exclusión de Pauli.</p>
              <p className="deep-copy">
                Dos fermiones no pueden ocupar el mismo estado cuántico. Gracias a
                esta regla, los electrones se organizan en capas alrededor del
                núcleo, los átomos tienen tamaño y la materia no colapsa sobre sí
                misma.
              </p>
              <div className="pauli-compare">
                <div>
                  <span>FERMIÓN · espín ½</span>
                  <strong>1 estado, 1 partícula</strong>
                  <p>Electrones, quarks y neutrinos.</p>
                </div>
                <div>
                  <span>BOSÓN · espín entero</span>
                  <strong>1 estado, muchas partículas</strong>
                  <p>Fotones, gluones y bosones W y Z.</p>
                </div>
              </div>
              <p className="analogy">
                <strong>En una frase:</strong> los fermiones son como personas en
                butacas separadas; los bosones, como fotones de luz que pueden
                amontonarse en el mismo lugar.
              </p>
            </article>
          </div>
        </section>

        <section className="section-band" id="constructor">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">05 · LOS LADRILLOS DEL NÚCLEO</p>
              <h2>Los quarks: nunca solos</h2>
              <p>
                Los quarks se combinan de tres en tres para formar bariones como el
                protón y el neutrón. La fuerza fuerte, mediada por gluones, los
                mantiene unidos. Intenta separarlos y solo conseguirás crear más
                quarks: es el confinamiento.
              </p>
            </div>
            <QuarkBuilder />
            <div className="builder-notes">
              <div>
                <h3>¿Qué es la carga de color?</h3>
                <p>
                  Los quarks tienen tres tipos de carga de color —rojo, verde y
                  azul— que nada tienen que ver con el color visible. Para formar un
                  hadrón, los colores deben combinarse de modo que el resultado sea
                  «neutro», como la luz blanca.
                </p>
              </div>
              <div>
                <h3>No todo son tríos</h3>
                <p>
                  Un quark y un antiquark forman un mesón, como el pión. Los
                  bariones, en cambio, tienen tres quarks. En las últimas décadas
                  se han confirmado también tetraquarks y pentaquarks: la familia
                  de los hadrones es más rica de lo que se pensaba.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap" id="fuerzas">
          <div className="section-heading">
            <p className="eyebrow">06 · CÓMO SE HABLAN LAS PARTÍCULAS</p>
            <h2>Las cuatro formas de interactuar</h2>
            <p>
              Las partículas no están aisladas: se atraen, se repelen y se
              transforman. Todo eso ocurre mediante cuatro interacciones
              fundamentales. Tres están descritas por el Modelo Estándar; la
              gravedad todavía se resiste.
            </p>
          </div>
          <Forces />
        </section>

        <section className="standard-section" id="modelo">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">07 · EL MAPA COMPLETO</p>
              <h2>El Modelo Estándar</h2>
              <p>
                Es la mejor descripción que tenemos de la materia y sus
                interacciones. Reúne 12 fermiones —6 quarks y 6 leptones— y 5
                bosones. Toca cualquier partícula del mapa para conocerla.
              </p>
            </div>

            <StandardModel />

            <div className="higgs-card">
              <div className="higgs-figure" aria-hidden="true">
                <span className="higgs-symbol">H</span>
                <span className="higgs-ring ring-one" />
                <span className="higgs-ring ring-two" />
                <span className="higgs-ring ring-three" />
              </div>
              <div>
                <p className="eyebrow">LA PIEZA QUE FALTABA</p>
                <h3>El campo de Higgs, explicado con una fiesta</h3>
                <p>
                  Imagina una fiesta llena de gente. Cuando entra una persona
                  anónima, nadie se fija y cruza la sala sin problema. Pero si entra
                  alguien famoso, la multitud se agolpa a su alrededor y le cuesta
                  avanzar: esa resistencia es una analogía de la masa. El campo de
                  Higgs impregna todo el universo, y las partículas que interactúan
                  con él adquieren masa.
                </p>
                <p className="higgs-note">
                  El bosón de Higgs, descubierto en el LHC en 2012, es una vibración
                  de ese campo. Sin él, los electrones no tendrían masa y los átomos
                  no podrían existir tal como los conocemos. Eso sí: la mayor parte
                  de la masa de protones y neutrones no viene del Higgs, sino de la
                  energía de los quarks y gluones en movimiento.
                </p>
              </div>
            </div>

            <div className="beyond">
              <div className="beyond-head">
                <p className="eyebrow">MÁS ALLÁ DEL MODELO</p>
                <h3>Lo que todavía no sabemos</h3>
                <p>
                  El Modelo Estándar es extraordinariamente preciso, pero solo
                  describe cerca del 5 % del universo. Estas son algunas de las
                  grandes preguntas abiertas.
                </p>
              </div>
              <div className="beyond-grid">
                <article>
                  <span className="beyond-index">01</span>
                  <h4>La gravedad</h4>
                  <p>
                    Es la única interacción sin una descripción cuántica
                    confirmada. Si existe el gravitón, todavía no lo hemos visto.
                  </p>
                </article>
                <article>
                  <span className="beyond-index">02</span>
                  <h4>La masa de los neutrinos</h4>
                  <p>
                    El Modelo original los suponía sin masa. Las oscilaciones de
                    neutrinos demuestran que tienen masa, y aún no sabemos por qué es
                    tan pequeña.
                  </p>
                </article>
                <article>
                  <span className="beyond-index">03</span>
                  <h4>La materia oscura</h4>
                  <p>
                    Cerca del 27 % del universo es materia que no emite luz. La
                    detectamos por su gravedad, pero no sabemos qué partículas la
                    forman.
                  </p>
                </article>
                <article>
                  <span className="beyond-index">04</span>
                  <h4>La energía oscura</h4>
                  <p>
                    Alrededor del 68 % del universo es una energía desconocida que
                    acelera su expansión. Es uno de los mayores misterios de la
                    física.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap antimatter-section" id="antimateria">
          <div className="section-heading">
            <p className="eyebrow">08 · LA OTRA CARA DE LA MATERIA</p>
            <h2>Antimateria: el espejo de la materia</h2>
            <p>
              Por cada partícula existe una antipartícula con la misma masa y el
              mismo espín, pero con la carga opuesta. No es ciencia ficción: se
              produce en laboratorios y se usa en medicina.
            </p>
          </div>

          <div className="antimatter">
            <div className="antimatter-pairs">
              <div className="matter-pair">
                <div>
                  <span>MATERIA</span>
                  <strong>e⁻</strong>
                  <p>Electrón</p>
                </div>
                <span className="pair-arrow" aria-hidden="true">⇄</span>
                <div className="anti">
                  <span>ANTIMATERIA</span>
                  <strong>e⁺</strong>
                  <p>Positrón</p>
                </div>
              </div>
              <div className="matter-pair">
                <div>
                  <span>MATERIA</span>
                  <strong>p</strong>
                  <p>Protón</p>
                </div>
                <span className="pair-arrow" aria-hidden="true">⇄</span>
                <div className="anti">
                  <span>ANTIMATERIA</span>
                  <strong>p̄</strong>
                  <p>Antiprotón</p>
                </div>
              </div>
              <div className="matter-pair">
                <div>
                  <span>MATERIA</span>
                  <strong>ν</strong>
                  <p>Neutrino</p>
                </div>
                <span className="pair-arrow" aria-hidden="true">⇄</span>
                <div className="anti">
                  <span>ANTIMATERIA</span>
                  <strong>ν̄</strong>
                  <p>Antineutrino</p>
                </div>
              </div>
            </div>

            <div className="antimatter-info">
              <h3>Cuando se encuentran, desaparecen</h3>
              <p>
                Materia y antimateria se aniquilan y convierten toda su masa en
                energía, siguiendo la famosa ecuación E = mc². Un gramo de
                antimateria liberaría una energía comparable a la de una bomba
                nuclear.
              </p>
              <ul>
                <li>
                  <strong>En medicina:</strong> la tomografía por emisión de
                  positrones (PET) usa positrones para estudiar el metabolismo.
                </li>
                <li>
                  <strong>Un misterio abierto:</strong> el universo debería haber
                  creado la misma cantidad de materia y antimateria, pero hoy
                  domina la materia. ¿Por qué?
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section-band" id="historia">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">09 · UNA HISTORIA DE PREGUNTAS</p>
              <h2>Cómo descubrimos el mundo invisible</h2>
              <p>
                La física de partículas no nació de un día para otro. Es el
                resultado de más de un siglo de experimentos, errores y preguntas
                que parecían imposibles de responder.
              </p>
            </div>
            <Timeline />
          </div>
        </section>

        <section className="section-wrap" id="metodo">
          <div className="section-heading">
            <p className="eyebrow">10 · CÓMO MIRAMOS LO INVISIBLE</p>
            <h2>Acelerar, chocar, detectar</h2>
            <p>
              No podemos ver un quark a simple vista, pero sí podemos hacer que
              deje huellas. Así trabajan los grandes laboratorios de física de
              partículas: fabrican condiciones extremas y reconstruyen lo que
              ocurre a partir de los fragmentos.
            </p>
          </div>
          <div className="method-grid">
            <article className="method-card">
              <span className="method-index">01</span>
              <div className="method-icon" aria-hidden="true">⇢</div>
              <h3>Acelerar</h3>
              <p>
                Los aceleradores usan campos electromagnéticos para impulsar
                protones o electrones hasta velocidades cercanas a la de la luz.
                Cuanta más energía, más profundo se puede explorar.
              </p>
            </article>
            <article className="method-card">
              <span className="method-index">02</span>
              <div className="method-icon burst" aria-hidden="true">✳</div>
              <h3>Chocar</h3>
              <p>
                En la colisión, la energía se convierte en nuevas partículas.
                Algunas son mucho más pesadas que las originales: es la ecuación
                E = mc² en acción.
              </p>
            </article>
            <article className="method-card">
              <span className="method-index">03</span>
              <div className="method-icon rings" aria-hidden="true">◎</div>
              <h3>Detectar</h3>
              <p>
                Capas de sensores miden la energía y reconstruyen las
                trayectorias de los fragmentos. Así se identifican partículas
                que viven una fracción minúscula de segundo.
              </p>
            </article>
          </div>
          <p className="method-note">
            El LHC del CERN, el acelerador más potente construido, hace chocar
            protones con una energía de unos 13,6 TeV. Sus detectores son
            verdaderas cámaras de niebla digitales del tamaño de edificios.
          </p>
        </section>

        <section className="section-wrap" id="glosario">
          <div className="section-heading">
            <p className="eyebrow">11 · PARA SEGUIR EXPLORANDO</p>
            <h2>Glosario: habla como un físico</h2>
            <p>
              Sin fórmulas y sin misterio. Busca cualquier término que hayas visto
              en la página y encuentra una explicación sencilla.
            </p>
          </div>
          <Glossary />
        </section>

        <section className="section-band quiz-section" id="quiz">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">12 · PON A PRUEBA TU CURIOSIDAD</p>
              <h2>¿Cuánto has descubierto?</h2>
              <p>
                Seis preguntas para repasar lo aprendido. No hay nota: solo
                curiosidad. Puedes intentarlo tantas veces como quieras.
              </p>
            </div>
            <Quiz />
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand-block">
            <a className="brand footer-brand" href="#inicio">
              <span className="brand-mark">✳</span> PARTÍCULAS
              <span className="brand-dot">.</span>
            </a>
            <p>
              Un viaje hacia los componentes fundamentales de la materia.
              Divulgación científica para mentes curiosas de cualquier edad.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Enlaces del sitio">
            <a href="#materia">La materia</a>
            <a href="#particulas">Partículas</a>
            <a href="#fuerzas">Fuerzas</a>
            <a href="#modelo">Modelo Estándar</a>
            <a href="#metodo">Cómo lo sabemos</a>
            <a href="#glosario">Glosario</a>
            <a href="#quiz">Quiz</a>
          </nav>
        </div>

        <div className="footer-sources">
          <span>Para seguir aprendiendo:</span>
          <a href="https://home.cern" target="_blank" rel="noopener noreferrer">CERN</a>
          <a href="https://www.fnal.gov" target="_blank" rel="noopener noreferrer">Fermilab</a>
          <a href="https://pdg.lbl.gov" target="_blank" rel="noopener noreferrer">Particle Data Group</a>
          <a href="https://science.nasa.gov" target="_blank" rel="noopener noreferrer">NASA Science</a>
        </div>

        <div className="footer-bottom">
          <span>Proyecto de divulgación científica · 2026</span>
          <span className="footer-small">
            Cifras aproximadas con fines educativos. Ilustraciones conceptuales.
          </span>
          <a className="footer-top-link" href="#inicio">Volver arriba ↑</a>
        </div>
      </footer>
    </>
  );
}
