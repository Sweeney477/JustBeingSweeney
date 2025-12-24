import React from 'react';
import GalleryGrid from '../components/GalleryGrid';
import Seo from '../components/Seo';
import { useSanityData } from '../services/useSanityData';
import { FEATURED_PROJECTS } from '../constants';

const ProjectsIndexPage: React.FC = () => {
  const { projects } = useSanityData();
  const list = projects.length > 0 ? projects : FEATURED_PROJECTS;

  return (
    <>
      <Seo
        title="Photography Projects | Just Being Sweeney"
        description="Photography projects and featured collections—Chicago street, architecture, and quiet moments."
        canonicalPath="/projects"
        type="website"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Photography Projects',
        }}
      />
      <div className="pt-20">
        <GalleryGrid projects={list} />
      </div>
    </>
  );
};

export default ProjectsIndexPage;


