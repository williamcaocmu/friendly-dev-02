import { useEffect, useState } from "react";
import MainLayout from "../layout/MainLayoyt";
import type { Project } from "../types/project";
import ProjectCard from "../components/ProjectCard";

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      fetch("http://localhost:8000/projects")
        .then((res) => res.json())
        .then((data) => {
          setProjects(data);
        });
    };

    fetchProjects();
  }, []);

  return (
    <MainLayout>
      <h2 className="text-3xl font-bold mb-8 text-white">🚀 Projects</h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </MainLayout>
  );
};

export default ProjectsPage;
