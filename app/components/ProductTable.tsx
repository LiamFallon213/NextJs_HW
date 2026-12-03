"use client";

import type { Product } from "./types";

type ProductTableProps = {
  products: Product[];
  filterText: string;
};

// Shows only the products whose title contains filterText (case-insensitive).
export default function ProductTable({ products, filterText }: ProductTableProps) {
  const search = filterText.toLowerCase();

  const rows = products
    .filter((product) => product.title.toLowerCase().includes(search))
    .map((product) => (
      // React needs a unique `key` on each item in a list
      <tr key={product.id}>
        <td>
          <img src={product.image} alt={product.title} />
        </td>
        <td>{product.title}</td>
        <td>{product.category}</td>
        <td className="price">${product.price.toFixed(2)}</td>
      </tr>
    ));

  if (rows.length === 0) {
    return <p>No products match &quot;{filterText}&quot;.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Image</th>
          <th>Title</th>
          <th>Category</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}
