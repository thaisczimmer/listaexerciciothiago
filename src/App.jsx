import { useState } from "react";
import Contador from "./Contador";
import Saudacao from "./Saudacao";
import Cadastro from "./Cadastro";
import ListaNomes from  "./ListaNomes";
import FormularioCadastro from "./FormularioCadastro";
import ListaUsuarios from "./ListaUsuario";
import ContadorHistorico from "./ContadorHistorico";
import MiniSistemaTarefas from "./MiniSistemaTarefas";


function App() {
  const [usuarios, setUsuarios] = useState([]);

  const adicionarUsuario = (novoUsuario) => {
    setUsuarios((prev) => [...prev, novoUsuario]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <Contador />
      <Saudacao />
      <Cadastro />
      <ListaNomes />
      <ContadorHistorico />
      <MiniSistemaTarefas />


      <h2>Cadastro de Usuários</h2>

      <FormularioCadastro adicionarUsuario={adicionarUsuario} />
      <ListaUsuarios usuarios={usuarios} />
    </div>
  );
}

export default App;