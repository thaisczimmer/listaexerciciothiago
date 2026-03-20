import { useState } from "react";

function ContadorHistorico() {
  const [count, setCount] = useState(0);
  const [historico, setHistorico] = useState([]);

  const incrementar = () => {
    const novoValor = count + 1;

    setCount(novoValor);
    setHistorico((prev) => [...prev, novoValor]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Contador com Histórico</h2>

      <h3>Valor atual: {count}</h3>

      <button onClick={incrementar}>
        Incrementar
      </button>

      <h4 style={{ marginTop: "20px" }}>Histórico:</h4>

      <ul style={{ listStyle: "none" }}>
        {historico.map((valor, index) => (
          <li key={index}>{valor}</li>
        ))}
      </ul>
    </div>
  );
}

export default ContadorHistorico;