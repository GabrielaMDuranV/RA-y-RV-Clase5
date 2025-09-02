import React, { useState } from 'react';
import './App.css';
import Binario from "./components/Binario";
import Result from "./components/Result";

const App: React.FC = () => {
  const [similarity, setSimilarity] = useState<number>(0);
  const [isEqual, setIsEqual] = useState<boolean>(false);
  
  const handleSimilarity = (sim: number, equal: boolean) => {
    setSimilarity(sim);
    setIsEqual(equal);
  };
  
  return (
    <div style={{ padding: "20px", backgroundColor: "#f0f2f5", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: "30px" }}>
        Comparador de Palabras Binario
      </h1>
      <Binario onSimilarity={handleSimilarity}/>
      <Result similarity={similarity} isEqual={isEqual}/>
    </div>
  );
}

export default App;