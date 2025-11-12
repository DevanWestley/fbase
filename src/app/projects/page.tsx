import { projects } from "@/lib/data";
import ProjectList from "@/components/projects/project-list";

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4 text-primary">
          All Capstone Projects
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Browse through all the amazing capstone projects from DTETI FT UGM students.
        </p>
      </section>
      
      <ProjectList projects={projects} />
    </div>
  );
}
