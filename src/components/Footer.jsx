import { Link } from "react-router-dom";
import { navLinks } from "../data";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <Link to="/" className="logo"><span>◥</span> JobFine</Link>
                <nav>{navLinks.map((l) => <a key={l} href="#">{l}</a>)}</nav>
                <small>© {new Date().getFullYear()} JobFine. All rights reserved.</small>
            </div>
        </footer>
    );
}