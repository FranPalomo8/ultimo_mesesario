import "./App.css";
import f1 from "./images/f1.jpg";
import f2 from "./images/f2.jpg";
import f3 from "./images/f3.jpeg";
import f4 from "./images/f4.jpeg";

function App() {
  return (
    <div className="app">
      {/* ❤️ Corazón y fotos circulares */}
      <div className="heart-container">
        <div className="heart"></div>

        <div className="circle-images">
          <img src={f1} alt="foto 1" className="circle circle1" />
          <img src={f2} alt="foto 2" className="circle circle2" />
          <img src={f3} alt="foto 3" className="circle circle3" />
        </div>
      </div>

      {/* 💬 Textos */}
      <div className="text-content">
        <h2>Feliz último mesesario de novios ❤️</h2>
        <p>
          Listos para empezar una nueva etapa, te amo con todo mi corazón, mente y alma.
        </p>
      </div>

      {/* 👋 Imagen inferior y firma */}
      <div className="bottom-section">
        <img src={f4} alt="manos" className="hands" />
        <p className="signature">Atte: Nai 💌</p>
      </div>
    </div>
  );
}

export default App;
