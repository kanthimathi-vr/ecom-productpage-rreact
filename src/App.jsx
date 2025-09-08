import { useState } from "react";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Filter from "./components/Filter";
import Cart from "./components/Cart";

function App() {
  const [category, setCategory] = useState("All");

  return (
    <CartProvider>
      <div className="max-w-3xl mx-auto p-4">
        <h1 className="text-3xl font-bold mb-4">🛍️ Product List</h1>
        <Filter category={category} setCategory={setCategory} />
        <ProductList category={category} />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;
