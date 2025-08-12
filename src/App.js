// App.jsx or Layout.jsx
import React from "react";
import FallingText from "./components/FallingText";
import "./App.css"; // make sure to include styles

function App() {
  return (
    <div className="app-container">
      <div className="logo-wrapper">
        <img src="/GaneshaLogo.png" alt="Ganesha Logo" className="logo" />
      </div>
      <FallingText />
    </div>
  );
}

export default App;
