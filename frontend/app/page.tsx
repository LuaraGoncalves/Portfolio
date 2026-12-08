import PortfolioHome from "@/components/portfolio-home";
import { getGistStudies } from "@/lib/api/gists-api";
import { getPortfolioProjects } from "@/lib/api/projects-api";
import { studies } from "@/lib/content/studies";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, gistStudies] = await Promise.all([getPortfolioProjects(), getGistStudies()]);
  return <PortfolioHome initialProjects={projects} studies={[...gistStudies, ...studies]} />;
}
