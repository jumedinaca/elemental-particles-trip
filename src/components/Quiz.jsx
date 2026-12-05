"use client";

import { useState } from "react";

const questions = [
  {
    question: "¿En qué dos grandes familias se dividen los fermiones?",
    options: [
      "Quarks y leptones",
      "Protones y electrones",
      "Átomos y moléculas",
      "Bosones y fotones",
    ],
    correct: 0,
    explanation:
      "Los fermiones se dividen en quarks (que sienten la fuerza fuerte) y leptones (como el electrón y el neutrino).",
  },
  {
    question: "¿Qué combinación de quarks forma un protón?",
    options: ["Dos down y uno up", "Dos up y uno down", "Tres down", "Un quark y un electrón"],
    correct: 1,
    explanation:
      "Un protón es uud: dos quarks up (+2/3 cada uno) y uno down (−1/3). La suma da +1.",
  },
  {
    question: "¿Cuál de estas partículas no tiene carga eléctrica?",
    options: ["Electrón", "Protón", "Neutrino", "Quark up"],
    correct: 2,
    explanation:
      "El neutrino es neutro. Además interactúa muy poco con la materia: billones de ellos te atraviesan cada segundo.",
  },
  {
    question: "¿Qué interacción mantiene unidos a los quarks dentro del protón?",
    options: ["La gravedad", "La electromagnética", "La fuerza débil", "La fuerza fuerte"],
    correct: 3,
    explanation:
      "La fuerza fuerte, mediada por gluones, une a los quarks. Es la interacción más intensa de la naturaleza.",
  },
  {
    question: "¿Qué explica el campo de Higgs?",
    options: [
      "Por qué las partículas tienen masa",
      "Por qué existe la gravedad",
      "Por qué los átomos son neutros",
      "Cómo se forman los electrones",
    ],
    correct: 0,
    explanation:
      "Las partículas que interactúan con el campo de Higgs adquieren masa. El bosón de Higgs, descubierto en 2012, es su vibración observable.",
  },
  {
    question: "¿Qué es la antimateria?",
    options: [
      "Materia sin masa",
      "Materia hecha de antipartículas con carga opuesta",
      "Un tipo de energía oscura",
      "Materia que solo existe en el espacio",
    ],
    correct: 1,
    explanation:
      "Cada partícula tiene una antipartícula con la misma masa y espín, pero carga opuesta. Al encontrarse, se aniquilan y liberan energía.",
  },
];

const results = [
  { min: 6, title: "¡Nivel experto!", text: "Dominas el mapa de la materia. Podrías explicárselo a cualquiera." },
  { min: 5, title: "¡Muy bien!", text: "Tienes una base sólida. Repasa el Modelo Estándar y te quedará todo claro." },
  { min: 3, title: "Buen camino", text: "Ya conoces lo esencial. Vuelve al explorador de partículas para afinar los detalles." },
  { min: 0, title: "Todo viaje empieza con curiosidad", text: "No pasa nada: lo importante es seguir preguntando. Repasa las secciones y vuelve a intentarlo." },
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[step];
  const isCorrect = selected === question?.correct;

  function choose(index) {
    if (checked) return;
    setSelected(index);
  }

  function check() {
    if (selected === null) return;
    setChecked(true);
    if (selected === question.correct) {
      setScore((current) => current + 1);
    }
  }

  function next() {
    if (step === questions.length - 1) {
      setFinished(true);
      return;
    }
    setStep((current) => current + 1);
    setSelected(null);
    setChecked(false);
  }

  function restart() {
    setStep(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const result = results.find((item) => score >= item.min);
    return (
      <div className="quiz-result">
        <p className="eyebrow">RESULTADO FINAL</p>
        <div className="quiz-score">
          {score}
          <span>/ {questions.length}</span>
        </div>
        <h3>{result.title}</h3>
        <p>{result.text}</p>
        <div className="quiz-result-actions">
          <button type="button" className="primary-button" onClick={restart}>
            Volver a intentarlo <span>↻</span>
          </button>
          <a className="ghost-button" href="#particulas">
            Repasar partículas
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-card">
      <aside className="quiz-aside">
        <div className="quiz-number">
          {String(step + 1).padStart(2, "0")}
          <span>/ {String(questions.length).padStart(2, "0")}</span>
        </div>
        <div className="quiz-progress-bar" aria-hidden="true">
          <span style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
        </div>
        <p className="quiz-score-live">
          Aciertos: <strong>{score}</strong>
        </p>
        <div className="quiz-dots" aria-hidden="true">
          {questions.map((_, index) => (
            <span
              key={index}
              className={
                index < step ? "done" : index === step ? "current" : ""
              }
            />
          ))}
        </div>
      </aside>

      <div className="quiz-content">
        <p className="eyebrow">PON A PRUEBA TU CURIOSIDAD</p>
        <h3>{question.question}</h3>
        <div className="quiz-options" role="group" aria-label="Opciones de respuesta">
          {question.options.map((option, index) => {
            let optionClass = "quiz-option";
            if (selected === index) optionClass += " selected";
            if (checked && index === question.correct) optionClass += " correct";
            if (checked && selected === index && index !== question.correct) optionClass += " wrong";
            return (
              <button
                key={option}
                type="button"
                className={optionClass}
                onClick={() => choose(index)}
                aria-pressed={selected === index}
                disabled={checked}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span>{option}</span>
                <span className="option-mark" aria-hidden="true">
                  {checked && index === question.correct
                    ? "✓"
                    : checked && selected === index
                      ? "✕"
                      : selected === index
                        ? "●"
                        : "○"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="quiz-actions">
          {!checked ? (
            <button
              type="button"
              className="primary-button"
              disabled={selected === null}
              onClick={check}
            >
              Comprobar respuesta <span>→</span>
            </button>
          ) : (
            <>
              <p className={isCorrect ? "feedback good" : "feedback bad"} role="status">
                <strong>{isCorrect ? "¡Correcto!" : "Casi."}</strong> {question.explanation}
              </p>
              <button type="button" className="primary-button" onClick={next}>
                {step === questions.length - 1 ? "Ver resultado" : "Siguiente pregunta"}{" "}
                <span>→</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
