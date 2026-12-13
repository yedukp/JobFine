import { useState } from "react";
import heroImg from "../assets/girl-laptop.jpg";
import "./Hero.css";


export default function Hero({ onSearch }) {
    const [value, setValue] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        onSearch(value.trim());
        // document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
    }
    return (
        <section className="hero container">
            <div className="hero-text">
                <h1>Find Your<br />Ideal Job</h1>
                <p className="hero-sub">
                    The digital marketing solution provider for Ford Dealers and
                    Lincoln Retailers turned to the DataRobot.
                </p>

                <form className="search" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Search job"
                        aria-label="Search job"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                    />
                    <button className="btn">Search</button>
                </form>

                <div className="stats">
                    <div className="stat-box">
                        <strong>8M+</strong>
                        <span>Matches Made</span>
                    </div>
                    <div>
                        <h3>Unlocking your potential</h3>
                        <p>Here to help with our logistics</p>
                        <a href="#" className="browse">Browse All Categories ↗</a>
                    </div>
                </div>
            </div>

            <div className="hero-visual">
                <div className="shape" />
                <img className="photo" src={heroImg} alt="Woman with laptop and coffee" />

                <div className="float alert">🔔 Job Alert Subscribe</div>

                <form className="float talent" onSubmit={(e) => e.preventDefault()}>
                    <label>Type of Work<input /></label>
                    <label>Position<input /></label>
                    <button className="btn">Search Talent</button>
                </form>

                <div className="float candidates">
                    <p>5k+ candidates get job</p>
                    <div className="avatars">
                        <i /><i /><i /><i /><b>+</b>
                    </div>
                </div>
            </div>
        </section>
    );
}