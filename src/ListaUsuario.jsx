import UsuarioItem from "./UsuarioItem";

function ListaUsuarios({ usuarios }) {
  return (
    <ul style={{ marginTop: "20px" }}>
      {usuarios.map((user, index) => (
        <UsuarioItem key={index} usuario={user} />
      ))}
    </ul>
  );
}

export default ListaUsuarios;