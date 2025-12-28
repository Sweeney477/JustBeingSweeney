import React from 'react';
import Hero from '../components/Hero';
import Intro from '../components/Intro';
import PhotoMap from '../components/PhotoMap';
import GalleryGrid from '../components/GalleryGrid';
import ShopTeaser from '../components/ShopTeaser';
import GearLocker from '../components/GearLocker';
import VibeCoding from '../components/VibeCoding';
import Seo from '../components/Seo';

import { useSanityData } from '../services/useSanityData';
import { FEATURED_PROJECTS, MAP_LOCATIONS, GEAR_LIST, VIBE_CODING_PROJECTS } from '../constants';

const HomePage: React.FC = () => {
  const { projects, locations, gear, vibeCoding, hero, intro, shopItems } = useSanityData();

  return (
    <>
      <Seo
        title="Just Being Sweeney | Chicago Photographer & Vibe Coder"
        description="Capturing Chicago & the world around me. Photography projects, monthly Chicago photos, and weekly vibe coding experiments."
        canonicalPath="/"
        type="website"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Just Being Sweeney',
            url: typeof window !== 'undefined' ? window.location.origin : undefined,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Sweeney',
            url: typeof window !== 'undefined' ? window.location.origin : undefined,
          },
        ]}
      />

      <Hero data={hero} />
      <Intro data={intro} />
      <PhotoMap locations={locations.length > 0 ? locations : MAP_LOCATIONS} />
      <GalleryGrid projects={projects.length > 0 ? projects : FEATURED_PROJECTS} />
      <VibeCoding projects={vibeCoding.length > 0 ? vibeCoding : VIBE_CODING_PROJECTS} />
      <ShopTeaser items={shopItems} />
      <GearLocker gearList={gear.length > 0 ? gear : GEAR_LIST} />
    </>
  );
};

export default HomePage;


