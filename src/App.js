import React from 'react';
import './App.css';

function App() {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '900px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#f0fdf4',
      minHeight: '100vh'
    }}>
      <header style={{
        backgroundColor: '#10B981',
        color: 'white',
        padding: '30px 20px',
        textAlign: 'center',
        borderRadius: '12px 12px 0 0',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>🏆 Sistema de Coaching Deportivo</h1>
        <p style={{ margin: '10px 0 0', fontSize: '1.2rem' }}>Escuela de Fútbol - Cartagena, Colombia</p>
      </header>

      <main style={{ 
        padding: '40px 20px', 
        backgroundColor: 'white', 
        borderRadius: '0 0 12px 12px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            color: '#065f46', 
            borderBottom: '3px solid #10B981', 
            paddingBottom: '10px',
            fontSize: '1.8rem'
          }}>📋 Objetivos del Sistema</h2>
          <ul style={{ 
            lineHeight: '1.8', 
            fontSize: '1.1rem',
            paddingLeft: '20px'
          }}>
            <li>✅ Proveer una ficha completa del jugador (personal, física, médica y deportiva).</li>
            <li>✅ Registrar y visualizar estadísticas por partido.</li>
            <li>✅ Analizar videos asociados a jugadas clave.</li>
            <li>✅ Facilitar el coaching personal mediante evaluación emocional y metas.</li>
            <li>✅ Integrar entrenadores, clubes y equipos al ecosistema del jugador.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ 
            color: '#065f46', 
            borderBottom: '3px solid #10B981', 
            paddingBottom: '10px',
            fontSize: '1.8rem'
          }}>📱 Funcionalidades</h2>
          <ul style={{ 
            lineHeight: '1.8', 
            fontSize: '1.1rem',
            paddingLeft: '20px'
          }}>
            <li>📲 Panel web para entrenadores.</li>
            <li>📱 App móvil para jugadores.</li>
            <li>📊 Visualización de estadísticas acumuladas y por partido.</li>
            <li>🎥 Acceso a clips de video con observaciones del entrenador.</li>
            <li>❤️ Herramientas de autoevaluación emocional y seguimiento de metas.</li>
          </ul>
        </section>

        <div style={{
          marginTop: '50px',
          textAlign: 'center',
          padding: '30px',
          backgroundColor: '#ecfdf5',
          borderRadius: '12px',
          border: '2px dashed #10B981'
        }}>
          <h3 style={{ color: '#065f46', margin: '0 0 15px' }}>¡Tu sistema está listo para crecer!</h3>
          <p>Próximamente: conexión con base de datos real, login para entrenadores y más.</p>
          <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#64748b' }}>
            Basado en el Manual del Sistema de Coaching Deportivo - Cartagena FC
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
