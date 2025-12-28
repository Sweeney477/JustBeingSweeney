import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

const NotFoundPage: React.FC = () => {
  return (
    <>
      <Seo
        title="Page Not Found | Just Being Sweeney"
        description="That page doesn’t exist. Browse projects, photos, or vibe coding."
        canonicalPath="/404"
        type="website"
      />
      <section className="pt-28 pb-20 bg-white dark:bg-brand-black transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="max-w-xl">
            <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">404</div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-black dark:text-white mb-4">
              Page not found
            </h1>
            <p className="text-brand-gray dark:text-gray-400 mb-8">
              Try one of these:
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/" className="px-5 py-3 bg-brand-black dark:bg-white text-white dark:text-brand-black text-xs font-bold uppercase tracking-widest">
                Home
              </Link>
              <Link to="/projects" className="px-5 py-3 border border-gray-300 dark:border-gray-700 text-brand-black dark:text-white text-xs font-bold uppercase tracking-widest">
                Projects
              </Link>
              <Link to="/photos" className="px-5 py-3 border border-gray-300 dark:border-gray-700 text-brand-black dark:text-white text-xs font-bold uppercase tracking-widest">
                Photos
              </Link>
              <Link to="/vibe" className="px-5 py-3 border border-gray-300 dark:border-gray-700 text-brand-black dark:text-white text-xs font-bold uppercase tracking-widest">
                Vibe
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;




