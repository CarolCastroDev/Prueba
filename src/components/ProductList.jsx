export default function ProductList({ productos, alEditar, alEliminar }) {
  if (productos.length === 0) {
    return <p>No hay productos</p>;
  }

  return (
    <ul>
      {productos.map((product) => (
        <li key={product.id}>
          {product.name} - ${product.price} - {product.stock}

          <button onClick={() => alEditar(product)}>
            Editar
          </button>

          <button onClick={() => alEliminar(product.id)}>
            Eliminar
          </button>
        </li>
      ))}
    </ul>
  );
}
