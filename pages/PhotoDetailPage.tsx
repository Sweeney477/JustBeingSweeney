import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Seo from '../components/Seo';
import { client, queries } from '../services/sanityClient';
import { Photo } from '../types';

const PhotoDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [photo, setPhoto] = useState<Photo | null>(null);

  useEffect(() => {
    if (!slug) return;
    client.fetch(queries.photoBySlug, { slug }).then((result) => {
      setPhoto(result);
    }).catch((err) => {
      setPhoto(null);
    });
  }, [slug]);

  const title = photo ? `${photo.title} | Chicago Photos` : 'Photo | Chicago Photos';
  const description = photo?.caption?.slice(0, 160) || 'Monthly Chicago photo.';

  const jsonLd = useMemo(() => {
    if (!photo) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Photograph',
      name: photo.title,
      description: photo.caption,
      image: photo.imageUrl,
      datePublished: photo.publishedAt,
    };
  }, [photo]);

  if (!photo) {
    return (
      <>
        <Seo title={`${title} | Just Being Sweeney`} description={description} canonicalPath={`/photos/${slug || ''}`} type="website" />
        <div className="pt-28 pb-20 container mx-auto px-6">
          <div className="text-brand-gray dark:text-gray-400">Loading photo…</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Seo
        title={`${photo.title} | Just Being Sweeney`}
        description={description}
        canonicalPath={`/photos/${photo.id}`}
        imageUrl={photo.imageUrl}
        type="article"
        jsonLd={jsonLd}
      />

      <article className="pt-28 pb-20 bg-white dark:bg-brand-black transition-colors duration-300">
        <div className="container mx-auto px-6">
          <Link to="/photos" className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:underline">
            Back to Photos
          </Link>

          <header className="mt-6">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-black dark:text-white mb-4">
              {photo.title}
            </h1>
            {photo.publishedAt && (
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
                {new Date(photo.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            )}
          </header>

          <figure className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-brand-dark/30">
            <img src={photo.imageUrl} alt={photo.title} className="w-full h-auto object-cover" />
          </figure>

          {photo.caption && (
            <p className="mt-6 text-lg text-brand-gray dark:text-gray-300 leading-relaxed font-light max-w-3xl">
              {photo.caption}
            </p>
          )}
        </div>
      </article>
    </>
  );
};

export default PhotoDetailPage;


