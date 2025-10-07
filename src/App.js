import React from 'react';
import './App.css';
import ModuleCard from './components/ModuleCard';

function App() {
  const modules = [
    { title: "Solicitudes", color: "#007BFF" },
    { title: "Actualización de información", color: "#28A745" },
    { title: "Tokens", color: "#FD7E14" },
    { title: "Alta de seguros", color: "#6F42C1" }
  ];

  return (
    <div className="App">
      <h1>Módulos Disponibles</h1>
      <div className="module-container">
        {modules.map((mod, index) => (
          <ModuleCard key={index} title={mod.title} color={mod.color} />
        ))}
      </div>
    </div>
  );
}

export default App;