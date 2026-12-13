import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import LogoBar from "../components/LogoBar";
import Categories from "../components/Categories";

export default function Home() {
  const navigate = useNavigate();
  const goSearch = (q) => navigate(q ? `/jobs?q=${encodeURIComponent(q)}` : "/jobs");

  return (
    <>
      <Hero onSearch={goSearch} />
      <LogoBar />
      <Categories onPick={goSearch} />
    </>
  );
}