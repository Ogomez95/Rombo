import React from 'react';
import './ModuleCard.css';

function ModuleCard({ title, color }) {
  return (
    <div className="module-card">
      <div className="module-content">
        <span>{title}</span>
        <div className="rombo" style={{ backgroundColor: color }}></div>
      </div>
    </div>
  );
}

export default ModuleCard;