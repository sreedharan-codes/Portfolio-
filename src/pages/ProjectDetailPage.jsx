import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';
import ProjectDetailSection from '../sections/ProjectDetailSection';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.name} - Sreedharan`;
    }
  }, [project]);

  if (!project) {
    return <Navigate to="/works" replace />;
  }

  return <ProjectDetailSection project={project} />;
}
