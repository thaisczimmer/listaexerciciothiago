import { useState } from "react";

function Contador() {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount(prev => prev + 1);
  };

  const decrementar = () => {
    setCount(prev => prev - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Contador Interativo</h1>

      <h2>{count}</h2>

      <button onClick={incrementar} style={{ marginRight: "10px" }}>
        Incrementar
      </button>

      <button onClick={decrementar}>
        Decrementar
      </button>
    </div>
  );
}

export default Contador;