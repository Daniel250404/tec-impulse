import React from 'react';
import './Workflow.css';

const Workflow: React.FC = () => {
  return (
    <section className="workflow-section">
      <h2>Como funciona</h2>
      <div className="workflow-grid">
        <div className="step">
          <div className="icon">🏪</div>
          <p>Crea tu perfil</p>
        </div>
        <div className="arrow">→</div>
        <div className="step">
          <div className="icon">📦</div>
          <p>Carga, Publica tus productos</p>
        </div>
        <div className="step-bottom">
          <div className="icon">💰</div>
          <p>Interactua y vende</p>
        </div>
      </div>
      <button className="btn-cta-bottom">Comenzar ahora</button>
    </section>
  );
};

export default Workflow;