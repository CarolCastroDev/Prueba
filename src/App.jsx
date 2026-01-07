import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productoActual, setproductoActual] = useState(null);

  function guardarProducto(producto) {
    let nuevosProductos = [];

    if (productoActual !== null) {
      nuevosProductos = productos.map((p) => {
        if (p.id === productoActual.id) {
          return {
            ...producto,
            id: p.id,
          };
        }
        return p;
      });
      setproductoActual(null);
    } else {
      nuevosProductos = [
        ...productos,
        {
          ...producto,
          id: Date.now(),
        },
      ];
    }

    setProductos(nuevosProductos);
  }

  function editarProducto(product) {
     setproductoActual(product);
  }

  function eliminarProducto() {
    localStorage.removeItem('productos')
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "600px", margin: "auto" }}>
      <h1>CRUD de Productos</h1>

      <ProductForm
        alGuardar={guardarProducto}
        productoActual={productoActual}
      />

      <ProductList
        productos={productos}
        alEditar={editarProducto}
        alEliminar={eliminarProducto}
      />
    </div>
  );
}
