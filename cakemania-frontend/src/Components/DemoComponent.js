import React from 'react'
import { useEffect, useState } from 'react';

function DemoComponent() {
     const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://localhost:7207/api/Home") // 👈 Backend URL
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  return (
    <div>
      <h1>🍰 Cake Mania Products</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DemoComponent
