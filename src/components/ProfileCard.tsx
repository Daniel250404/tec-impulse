import React from 'react';
import './ProfileCard.css';


const ProfileCard: React.FC = () => {
  return (
    <div className="profile-card">
        <div className="card-logo">
        </div>
      <div className="card-banner"></div>
      <div className="card-content">
    
        <div className="card-text">
          <h3>Tec-Impulse studio</h3>
          <p>Te ayudamos a promocionar, vender y gestionar tu negocio en un solo lugar.</p>
        </div>

        {/* Footer con acciones */}
        <div className="card-footer">
          <div className="footer-left">
            <span className="info-item">📍Compartir</span>
            <span className="info-item">👥 1.5K Seguidores</span>
          </div>
          <button className="btn-profile">Ver Perfil</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;