import { useState, useEffect } from "react";

export default function ProductForm({ alGuardar, productoActual }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (productoActual) {
      setName(productoActual.name);
      setPrice(productoActual.price);
      setStock(productoActual.stock);
    }
  }, [productoActual]);

  function enviar(e) {
    e.preventDefault();

    if (name === "" || price === "" || stock === "") {
      alert("Completa los campos");
      return;
    }

    alGuardar({
      name: name,
      price: price,
      stock: stock,
    });
 
    setName("");
    setPrice("");
    setStock("");
  }

  return (
    <form onSubmit={enviar}>
      <input
        type="text"
        placeholder="Nombre del producto"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <button type="submit">
        Guardar
      </button>
    </form>
  );
}
