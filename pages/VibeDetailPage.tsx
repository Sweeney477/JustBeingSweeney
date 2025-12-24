import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Github } from 'lucide-react';
import Seo from '../components/Seo';
import { client, queries } from '../services/sanityClient';
import { CodingProject } from '../types';
import { PortableText } from '@portabletext/react';

const VibeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<CodingProject | null>(null);

  useEffect(() => {
    if (!slug) return;
    client.fetch(queries.vibeBySlug, { slug }).then(setProject).catch(() => setProject(null));
  }, [slug]);

  const title = project ? `${project.title} | Vibe Coding` : 'Vibe Coding Project';
  const description = project?.excerpt || project?.description?.slice(0, 160) || 'Weekly vibe coding experiment.';

  const jsonLd = useMemo(() => {
    if (!project) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: project.title,
      description: project.description,
      codeRepository: project.repoUrl,
      url: typeof window !== 'undefined' ? window.location.href : undefined,
    };
  }, [project]);

  if (!project) {
    return (
      <>
        <Seo title={`${title} | Just Being Sweeney`} description={description} canonicalPath={`/vibe/${slug || ''}`} type="website" />
        <div className="pt-28 pb-20 container mx-auto px-6">
          <div className="text-brand-gray dark:text-gray-400">Loading project…</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo
        title={`${project.title} | Just Being Sweeney`}
        description={description}
        canonicalPath={`/vibe/${project.id}`}
        imageUrl={project.imageUrl}
        type="article"
        jsonLd={jsonLd}
      />

      <article className="pt-28 pb-20 bg-white dark:bg-brand-black transition-colors duration-300">
        <div className="container mx-auto px-6">
          <Link to="/vibe" className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:underline">
            Back to Vibe Coding
          </Link>

          <header className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-black dark:text-white mb-4">
                {project.title}
              </h1>
              {project.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded border border-gray-200 dark:border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-lg text-brand-gray dark:text-gray-300 leading-relaxed font-light">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-4 mt-8">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-5 py-3 bg-brand-black dark:bg-white text-white dark:text-brand-black hover:bg-brand-accent hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    className="inline-flex items-center text-xs font-bold uppercase tracking-widest px-5 py-3 border border-gray-300 dark:border-gray-700 text-brand-black dark:text-white hover:border-brand-accent hover:text-brand-accent transition-colors"
                  >
                    <Github className="w-4 h-4 mr-2" /> Code
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-brand-dark/30">
              <img src={project.imageUrl} alt={project.title} className="w-full h-auto object-cover" />
            </div>
          </header>

          {project.body?.length ? (
            <section className="mt-14">
              <div className="space-y-6 text-brand-black dark:text-gray-200 leading-relaxed">
                <PortableText value={project.body as any} />
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </>
  );
};

export default VibeDetailPage;


