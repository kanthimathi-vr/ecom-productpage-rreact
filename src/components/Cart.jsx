// src/components/Cart.jsx
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, totalPrice, addToCart, removeFromCart, deleteFromCart } = useCart();

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-2">🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul className="space-y-2">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded"
              >
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-600">
                    ${item.price} × {item.quantity} = ${item.price * item.quantity}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="px-2 py-1 text-sm bg-red-500 text-white rounded"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="px-2 py-1 text-sm bg-green-500 text-white rounded"
                  >
                    +
                  </button>
                  <button
                    onClick={() => deleteFromCart(item.id)}
                    className="px-2 py-1 text-sm bg-gray-700 text-white rounded"
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 font-semibold">Total: ${totalPrice}</p>
        </>
      )}
    </div>
  );
}
