import { useState } from "react";

function ListaNomes() {
  const [nome, setNome] = useState("");
  const [lista, setLista] = useState([]);

  const adicionarNome = () => {
    if (nome.trim() === "") return;

    setLista((prev) => [...prev, nome]);
    setNome("");
  };

  const removerNome = (indexRemover) => {
    setLista((prev) =>
      prev.filter((_, index) => index !== indexRemover)
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Lista de Nomes</h2>

      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Digite um nome"
      />

      <button onClick={adicionarNome} style={{ marginLeft: "10px" }}>
        Adicionar
      </button>

      <ul style={{ marginTop: "20px", listStyle: "none" }}>
        {lista.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {item}
            <button
              onClick={() => removerNome(index)}
              style={{ marginLeft: "10px" }}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaNomes;