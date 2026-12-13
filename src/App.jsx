import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route
            path="*"
            element={
              <div className="container" style={{ padding: "4rem 0" }}>
                <h2>Page not found</h2>
                <Link to="/" className="browse">Back home</Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}