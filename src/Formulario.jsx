import { useState } from "react";

function Formulario({ adicionarNome }) {
  const [nome, setNome] = useState("");

  const handleSubmit = () => {
    if (nome.trim() === "") return;

    adicionarNome(nome);
    setNome("");
  };

  return (
    <div>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite um nome"
      />

      <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
        Adicionar
      </button>
    </div>
  );
}

export default Formulario;