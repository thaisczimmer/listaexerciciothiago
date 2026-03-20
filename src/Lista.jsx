import Item from "./Item";

function Lista({ lista, removerNome }) {
  return (
    <ul style={{ marginTop: "20px", listStyle: "none" }}>
      {lista.map((item, index) => (
        <Item
          key={index}
          nome={item}
          onRemover={() => removerNome(index)}
        />
      ))}
    </ul>
  );
}

export default Lista;