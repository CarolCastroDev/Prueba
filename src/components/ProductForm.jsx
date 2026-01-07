import { useState, useEffect } from "react";

export default function ProductForm({ alGuardar, productoActual }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (productoActual) {
      setNombre(productoActual.nombre);
      setDescripcion(productoActual.descripcion);
      setCategoria(productoActual.categoria);
      setPrecio(productoActual.precio);
      setStock(productoActual.stock);
    }
  }, [productoActual]);

  function enviar(e) {


    e.preventDefault();

    if (
      nombre === "" ||
      descripcion === "" ||
      categoria === "" ||
      precio === "" ||
      stock === ""
    ) {
      alert("Completa todos los campos");
      return;
    }

    localStorage.setItem('productos', JSON.stringify({
      'nombre': nombre,
      'descripcion': descripcion,
      'categoria':categoria,
      'precio': precio,
      'stock': stock,
    }))
   
    

    alGuardar({
      nombre,
      descripcion,
      categoria,
      precio,
      stock,
    });

    setNombre("");
    setDescripcion("");
    setCategoria("");
    setPrecio("");
    setStock("");
  }

  return (
    <form onSubmit={enviar}>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <input
        type="text"
        placeholder="Categoría"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <button type="submit">Guardar</button>
    </form>
  );
}