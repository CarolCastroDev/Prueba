export default function ProductList({ alEditar, alEliminar }) {
  let productosStorage = JSON.parse(localStorage.getItem('productos')) ?? []
  return (
    <ul>
     
        <li key={productosStorage.id}>
          Nombre:{productosStorage.nombre}<br />
          Descripcion:{productosStorage.descripcion}<br />
          Categoría: {productosStorage.categoria}<br />
          Precio: ${productosStorage.precio} <br />
          Stock: {productosStorage.stock}
          <br />

          <button onClick={() => alEditar(productosStorage)}>
            Editar
          </button>

          <button onClick={() => alEliminar(productosStorage)}>
            Eliminar
          </button>
        </li>
      
    </ul>
  );
}