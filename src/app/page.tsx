import { projects } from "@/lib/data";
import ProjectList from "@/components/projects/project-list";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary">
          Welcome to Capstone Connect
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Discover and continue impactful capstone projects. Ensure sustainability in research and implementation by connecting with past projects and teams.
        </p>
      </section>
      
      <ProjectList projects={projects} />
    </div>
  );
}
