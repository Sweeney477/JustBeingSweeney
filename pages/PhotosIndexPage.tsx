import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { client, queries } from '../services/sanityClient';
import { Photo } from '../types';

const PhotosIndexPage: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);

  useEffect(() => {
    client.fetch(queries.photosList).then(setPhotos).catch(() => setPhotos([]));
  }, []);

  return (
    <>
      <Seo
        title="Chicago Photos | Just Being Sweeney"
        description="Monthly Chicago photos—new work added regularly. Browse the archive by date."
        canonicalPath="/photos"
        type="website"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Chicago Photos',
        }}
      />

      <section className="pt-28 pb-20 bg-white dark:bg-brand-black transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-black dark:text-white mb-3">
                Chicago Photos
              </h1>
              <p className="text-brand-gray dark:text-gray-400 max-w-2xl">
                A growing monthly archive—street, architecture, weather, and quiet moments.
              </p>
            </div>
          </div>

          {photos.length === 0 ? (
            <div className="text-brand-gray dark:text-gray-400">
              No photos yet. Publish your first <span className="font-bold">photo</span> document in Sanity Studio.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {photos.map((p) => (
                <Link
                  key={p.id}
                  to={`/photos/${p.id}`}
                  className="group block bg-gray-50 dark:bg-brand-dark/30 border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:border-brand-accent/50 transition-colors"
                >
                  <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900 overflow-hidden">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                      {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' }) : 'Unpublished'}
                    </div>
                    <h2 className="text-lg font-bold text-brand-black dark:text-white group-hover:text-brand-accent transition-colors">
                      {p.title}
                    </h2>
                    {p.caption && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2">
                        {p.caption}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default PhotosIndexPage;


