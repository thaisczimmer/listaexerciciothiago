import { useState } from "react";

function MiniSistemaTarefas() {
  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState([]);

  const adicionarTarefa = () => {
    if (tarefa.trim() === "") return;

    setTarefas((prev) => [...prev, tarefa]);
    setTarefa("");
  };

  const removerTarefa = (indexRemover) => {
    setTarefas((prev) =>
      prev.filter((_, index) => index !== indexRemover)
    );
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Mini Sistema de Tarefas</h2>

      <input
        type="text"
        value={tarefa}
        onChange={(e) => setTarefa(e.target.value)}
        placeholder="Digite uma tarefa"
      />

      <button onClick={adicionarTarefa} style={{ marginLeft: "10px" }}>
        Adicionar
      </button>

      {/* 🔹 contador */}
      <p style={{ marginTop: "20px" }}>
        Você tem {tarefas.length} tarefas cadastradas
      </p>

      <ul style={{ listStyle: "none", marginTop: "20px" }}>
        {tarefas.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {item}
            <button
              onClick={() => removerTarefa(index)}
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

export default MiniSistemaTarefas;