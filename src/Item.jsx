function Item({ nome, onRemover }) {
  return (
    <li style={{ marginBottom: "10px" }}>
      {nome}
      <button onClick={onRemover} style={{ marginLeft: "10px" }}>
        Remover
      </button>
    </li>
  );
}

export default Item;