import React from "react";
import {
  Store,
  Package,
  Users,
  ArrowDown,
  Sparkles,
  ShoppingCart,
  BadgeDollarSign,
  ShoppingBag,
  Navigation, 
  TrendingUp,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProfileCard from "../components/ProfileCard";
import "./LandingPage.css";

const LandingPage: React.FC = () => {
  const stats = [
    {
      icon: <Store size={28} />,
      value: "1K+",
      label: "Emprendedores",
    },
    {
      icon: <Package size={28} />,
      value: "10K+",
      label: "Productos",
    },
    {
      icon: <Users size={28} />,
      value: "20K+",
      label: "Clientes",
    },
  ];

  const steps = [
    {
      icon: <Store size={40} />,
      title: "Crea tu perfil",
      description: "Registra tu negocio y personaliza tu presencia digital.",
    },
    {
      icon: <ShoppingCart size={40} />,
      title: "Publica tus productos",
      description: "Carga tu catálogo y haz visibles tus servicios.",
    },
    {
      icon: <BadgeDollarSign size={40} />,
      title: "Interactúa y vende",
      description: "Conecta con clientes y aumenta tus ventas.",
    },
  ];

  return (
    <div className="landing-page">
      <Navbar />

      <main className="landing-grid">
        {/* ================= LEFT COLUMN ================= */}
        <section className="col-left">
          <div className="hero-content">
            <span className="hero-badge">
              <Sparkles size={18} />
              Identidad Digital
            </span>

            <h1>El impulso digital que tu</h1>
            <h2>emprendimiento necesita</h2>

            <div className="hero-actions">
              <button className="btn-main">Registrar Mi Negocio</button>
              <button className="btn-secondary">Soy Usuario Casual</button>
            </div>

            <div className="btn-pruebas">
              <button className="btn1">Todo</button>
              <button className="btn1">Restaurantes</button> 
              <button className="btn1">Moda</button>
              <button className="btn1">Belleza</button>
            </div>
          </div>
          
          <ProfileCard />

             {/* SECCIÓN NUESTRO VALOR */} 
          <section className="our-value-container">
            <h2 className="value-title">Nuestro Valor</h2>
            <p className="value-description">
              Tec-Impulse nace de la necesidad de acercar la tecnología a los emprendedores 
              que aún no tienen presencia digital sólida. Construimos un ecosistema donde 
              la visibilidad, comunidad y comercio estén en un mismo lugar.
            </p>

            <div className="value-features">
              <div className="feature-item">
                <ShoppingBag size={24} />
                <span>Vende</span>
              </div>
              <div className="feature-item">
                <Navigation size={24} />
                <span>Navega</span>
              </div>
              <div className="feature-item">
                <TrendingUp size={24} />
                <span>Crece</span>
              </div>
            </div>
          </section>

          {/* STATS */}
          <div className="stats-container">
            {stats.map((stat, index) => (
              <div className="stat-item" key={index}>
                <div className="stat-icon">{stat.icon}</div>

                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="divider"></div>

        {/* ================= RIGHT COLUMN ================= */}
        <section className="col-right">

          <h3>¿QUE SOMOS?</h3>

          <div className="container-about">
            <div className="cart-about">
              <strong>3 En 1</strong>
              <div className="tags">
                <span>Feed</span>
                <span>E-Commerce</span>
                <span>Peril</span>
              </div>
            </div>
          </div>

          <p className="hero-description">
            Una plataforma donde los emprendedores pueden crear su perfil,
            publicar sus productos o servicios, conectar con otros y vender sin
            intermediarios costosos.
          </p>

            {/* COMO FUNCIONA */}

          <div className="workflow">
            <h2>¿Cómo funciona?</h2>
            <p className="workflow-subtitle">
              Comienza en minutos y lleva tu negocio al siguiente nivel.
            </p>

            <div className="workflow-steps">
              {steps.map((step, index) => (
                <React.Fragment key={index}>
                  <div className="step">
                    <div className="step-icon">{step.icon}</div>

                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>

                  {index < steps.length - 1 && (
                    <div className="arrow">
                      <ArrowDown size={28} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <button className="btn-main workflow-button">Comenzar Ahora</button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
