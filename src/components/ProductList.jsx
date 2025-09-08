import productsData from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductList({ category }) {
  const { addToCart } = useCart();

  const filtered = category === "All"
    ? productsData
    : productsData.filter(p => p.category === category);

  return (
    <div className="grid grid-cols-2 gap-4">
      {filtered.map((product) => (
        <div key={product.id} className="border p-4 rounded shadow">
          <h2 className="text-lg font-semibold">{product.name}</h2>
          <p>Category: {product.category}</p>
          <p>${product.price}</p>
          <button
            className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
