import { useState } from "react";

function Saudacao() {
  const [nome, setNome] = useState("");

  const handleChange = (event) => {
    setNome(event.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Digite seu nome:</h2>

      <input
        type="text"
        value={nome}
        onChange={handleChange}
        placeholder="Seu nome"
      />

      <p>Olá {nome}</p>
    </div>
  );
}

export default Saudacao;