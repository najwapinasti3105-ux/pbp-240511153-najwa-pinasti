import ItemCard from "./ItemCard";

export default function ItemList({ items, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="studio-status">Loading curated items from MongoDB...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="studio-status">
        No products curated yet. Use the form above to add your first item.
      </div>
    );
  }

  return (
    <div className="recent-grid">
      {items.map((item) => (
        <ItemCard
          key={item._id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
