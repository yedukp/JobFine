import { categories } from "../data";
import "./Categories.css";

export default function Categories({ onPick }) {
  return (
    <section className="categories container">
      <h2>Browse by category</h2>
      <div className="cat-grid">
        {categories.map((c) => (
          <button key={c.id} className="cat-card" onClick={() => onPick(c.name)}>
            <span className="cat-icon">{c.icon}</span>
            <strong>{c.name}</strong>
            <small>{c.count} open roles</small>
          </button>
        ))}
      </div>
    </section>
  );
}