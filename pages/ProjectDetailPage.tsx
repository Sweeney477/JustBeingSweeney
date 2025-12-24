import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Seo from '../components/Seo';
import { client, queries } from '../services/sanityClient';
import { Project } from '../types';

const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!slug) return;
    client.fetch(queries.projectBySlug, { slug }).then(setProject).catch(() => setProject(null));
  }, [slug]);

  const title = project ? `${project.title} | Just Being Sweeney` : 'Project | Just Being Sweeney';
  const description = project?.description?.slice(0, 160) || 'Photography project details and gallery.';

  const jsonLd = useMemo(() => {
    if (!project) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      image: project.imageUrl ? [project.imageUrl] : undefined,
    };
  }, [project]);

  if (!project) {
    return (
      <>
        <Seo title={title} description={description} canonicalPath={`/projects/${slug || ''}`} type="website" />
        <div className="pt-28 pb-20 container mx-auto px-6">
          <div className="text-brand-gray dark:text-gray-400">Loading project…</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo
        title={title}
        description={description}
        canonicalPath={`/projects/${project.id}`}
        imageUrl={project.imageUrl}
        type="article"
        jsonLd={jsonLd}
      />

      <article className="bg-white dark:bg-brand-black transition-colors duration-300">
        {/* Hero */}
        <header className="relative h-[70vh] w-full">
          <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
          <div className="absolute top-24 left-0 w-full px-6">
            <div className="container mx-auto">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-white/90 hover:text-white text-xs font-bold uppercase tracking-widest bg-black/40 hover:bg-brand-accent backdrop-blur-md border border-white/10 px-5 py-3 rounded-full transition-colors"
              >
                Back to Projects
              </Link>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 text-white">
            <div className="container mx-auto">
              <span className="inline-block px-3 py-1 mb-4 border border-white/40 text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-sm">
                {project.category}
              </span>
              <h1 className="text-4xl md:text-7xl font-serif font-bold mb-4">{project.title}</h1>

              <div className="flex flex-wrap gap-6 text-sm font-medium text-white/85">
                {project.year && (
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {project.year}
                  </div>
                )}
                {project.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Body */}
        <section className="container mx-auto px-6 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Description */}
            <motion.aside
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:w-1/3"
            >
              <div className="lg:sticky lg:top-28">
                <h2 className="text-2xl font-serif font-bold text-brand-black dark:text-white mb-6">About</h2>
                <p className="text-lg text-brand-gray dark:text-gray-300 leading-relaxed font-light mb-8">
                  {project.description || 'Project description coming soon.'}
                </p>
                <div className="w-12 h-1 bg-brand-accent mb-8" />
              </div>
            </motion.aside>

            {/* Gallery */}
            <div className="lg:w-2/3 space-y-8">
              {project.galleryImages?.map((img, index) => (
                <motion.figure
                  key={img}
                  initial={{ y: 40, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-sm bg-gray-100 dark:bg-gray-800 shadow-sm"
                >
                  <img
                    src={img}
                    alt={`${project.title} photo ${index + 1}`}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.figure>
              ))}
              {!project.galleryImages?.length && (
                <div className="h-64 flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-400">
                  More images coming soon.
                </div>
              )}
            </div>
          </div>
        </section>
      </article>
    </>
  );
};

export default ProjectDetailPage;


