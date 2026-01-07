import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

export default function App() {
  const [productos, setProductos] = useState([]);
  const [productoActual, setproductoActual] = useState(null);

  function guardarProducto(product) {
    let nuevosProductos = [];

    if (productoActual !== null) {
      nuevosProductos = productos.map((p) => {
        if (p.id === productoActual.id) {
          return {
            ...product,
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
          ...product,
          id: Date.now(),
        },
      ];
    }

    setProductos(nuevosProductos);
  }

  function editarProducto(product) {
    setproductoActual(product);
  }

  function eliminarProducto(id) {
    const newProducts = productos.filter((p) => p.id !== id);
    setProductos(newProducts);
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
