import { brands } from "../data";
import "./LogoBar.css";


export default function LogoBar() {
  return (
    <section className="logobar">
      <div className="container logos">
        {brands.map((b) => <span key={b}>{b}</span>)}
      </div>
    </section>
  );
}