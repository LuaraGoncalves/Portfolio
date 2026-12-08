import PortfolioHome from "@/components/portfolio-home";
import { getGistStudies } from "@/lib/gists-api";
import { getPortfolioProjects } from "@/lib/projects-api";
import { studies } from "@/lib/studies";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [projects, gistStudies] = await Promise.all([getPortfolioProjects(), getGistStudies()]);
  return <PortfolioHome initialProjects={projects} studies={[...gistStudies, ...studies]} />;
}
