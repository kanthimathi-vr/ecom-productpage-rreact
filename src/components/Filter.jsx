export default function Filter({ category, setCategory }) {
  return (
    <div className="mb-4">
      <select
        className="p-2 border rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Clothing">Clothing</option>
        <option value="Accessories">Accessories</option>
      </select>
    </div>
  );
}
