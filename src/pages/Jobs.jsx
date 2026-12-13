import { useSearchParams } from "react-router-dom";
import FeaturedJobs from "../components/FeaturedJobs";

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";

  return <FeaturedJobs query={query} onClear={() => setParams({})} />;
}