import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";

interface Project {
  id: number;
  title: string;
  description: string;
  images: string[];
  githubLink: string;
  deploymentLink: string;
  skills: string[];
}

const ProjectsSection = () => {
  const [projectData, setProjectData] = useState<Project[]>([]);

  useEffect(() => {
    const loadProjects = async () => {
      fetch("/projects.json")
        .then((res) => res.json())
        .then((data) => setProjectData(data));
    };
    loadProjects();
  }, []);

  return (
    <section id="projects">
      <h2 className="text-xl lg:hidden uppercase font-bold mb-4 text-custom-red">
        Projects
      </h2>
      <div className="flex justify-center items-center flex-col">
        {projectData.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            images={project.images}
            githubLink={project.githubLink}
            deploymentLink={project.deploymentLink}
            skills={project.skills}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
