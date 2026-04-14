import { useState } from "react";

export default function ProductDetails({ setData }) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const handleCalculate = () => {
    if (!name || !qty || !price) return;

    const total = qty * price;

    setData({
      name,
      qty,
      price,
      total
    });
  };

  const handleReset = () => {
    setName("");
    setQty("");
    setPrice("");
    setData(null);
  };

  return (
    <div>
      <h3>Product Details</h3>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br />

      <input
        type="number"
        placeholder="Quantity"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      /><br />

      <input
        type="number"
        placeholder="Unit Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      /><br /><br />

      <button onClick={handleCalculate}>Calculate</button>
      <button onClick={handleReset} style={{ marginLeft: "10px" }}>Reset</button>
    </div>
  );
}