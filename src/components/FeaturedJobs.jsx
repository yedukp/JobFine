import { jobs } from "../data";
import "./FeaturedJobs.css";

export default function FeaturedJobs({ query, onClear }) {
    const q = query.toLowerCase();
    const filtered = jobs.filter((j) =>
        [j.title, j.company, j.location, j.type, j.category].some((f) =>
            f.toLowerCase().includes(q)
        )
    );

    return (
        <section id="jobs" className="jobs container">
            <div className="jobs-head">
                <h2>{query ? `Results for "${query}"` : "Featured jobs"}</h2>
                {query && <button className="btn" onClick={onClear}>Clear</button>}
            </div>

            {filtered.length === 0 ? (
                <p className="empty">No jobs match your search.</p>
            ) : (
                <div className="job-grid">
                    {filtered.map((j) => (
                        <article key={j.id} className="job-card">
                            <span className="tag">{j.type}</span>
                            <h3>{j.title}</h3>
                            <p>{j.company} · {j.location}</p>
                            <a href="#" className="browse">Apply now ↗</a>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}