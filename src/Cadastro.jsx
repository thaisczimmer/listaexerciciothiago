import { useState } from "react";

function Cadastro() {
  const [form, setForm] = useState({
    nome: "",
    email: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,          // mantém os outros campos
      [name]: value     // atualiza só o campo alterado
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Cadastro</h2>

      <input
        type="text"
        name="nome"
        placeholder="Nome"
        value={form.nome}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <div style={{ marginTop: "20px" }}>
        <p>Nome: {form.nome}</p>
        <p>Email: {form.email}</p>
      </div>
    </div>
  );
}

export default Cadastro;