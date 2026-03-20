function UsuarioItem({ usuario }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      {usuario.nome} - {usuario.email}
    </li>
  );
}

export default UsuarioItem;