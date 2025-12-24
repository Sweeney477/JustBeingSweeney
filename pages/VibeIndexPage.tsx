import React from 'react';
import Seo from '../components/Seo';
import VibeCoding from '../components/VibeCoding';
import { useSanityData } from '../services/useSanityData';
import { VIBE_CODING_PROJECTS } from '../constants';

const VibeIndexPage: React.FC = () => {
  const { vibeCoding } = useSanityData();
  const list = vibeCoding.length > 0 ? vibeCoding : VIBE_CODING_PROJECTS;

  return (
    <>
      <Seo
        title="Vibe Coding | Just Being Sweeney"
        description="Weekly vibe coding experiments—AI, automation, and creative coding projects."
        canonicalPath="/vibe"
        type="website"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Vibe Coding Projects',
        }}
      />
      <div className="pt-24">
        <VibeCoding projects={list} />
      </div>
    </>
  );
};

export default VibeIndexPage;


