import { useState } from "react";

function FormularioCadastro({ adicionarUsuario }) {
  const [form, setForm] = useState({
    nome: "",
    email: ""
  });

  const [erro, setErro] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    // 🔴 validação
    if (form.nome.trim() === "") {
      setErro("O nome não pode ser vazio");
      return;
    }

    // limpa erro se estiver ok
    setErro("");

    // adiciona usuário
    adicionarUsuario(form);

    // ✔️ limpa formulário
    setForm({
      nome: "",
      email: ""
    });
  };

  return (
    <div>
      <input
        type="text"
        name="nome"
        placeholder="Nome"
        value={form.nome}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />

      <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
        Salvar
      </button>

      {/* mensagem de erro */}
      {erro && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {erro}
        </p>
      )}
    </div>
  );
}

export default FormularioCadastro;