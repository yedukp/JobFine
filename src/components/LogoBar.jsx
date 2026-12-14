import { brands } from "../data";
import "./LogoBar.css";

export default function LogoBar() {
  return (
    <section className="logobar">
      <div className="container logos">
        {brands.map((b) => (
          <img key={b.name} src={b.logo} alt={b.name} loading="lazy" />
        ))}
      </div>
    </section>
  );
}