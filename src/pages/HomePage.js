import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData'; 


import BackgroundImage from '../assets/desktop.jpg'; 


import { ReactComponent as DosyaIcon } from '../assets/dosyaIcon.svg';

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div>
      {}
      <div
        className="relative h-screen bg-cover bg-center flex items-center"
        style={{ backgroundImage: `url(${BackgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
        <div className="relative z-10 p-8 md:p-16 lg:p-24 max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {t('home_page.slogan1')}
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-gray-300">
            {t('home_page.slogan2')}
          </p>
        </div>
      </div>

      {}
      <div className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {t('home_page.projects_section_title')}
            </h2>
          </div>
          
          {}
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projectsData.map((project) => (
              <Link to={`/projects/${project.id}`} key={project.id} className="group block">
                {}
                <div className="overflow-hidden rounded-lg shadow-lg group-hover:shadow-xl transition-shadow duration-300 bg-white">
                  
                  {}
                  <div className="h-48 bg-slate-100 flex items-center justify-center p-6">
                    <DosyaIcon className="h-24 w-auto text-slate-800" />
                  </div>
                  
                  {}
                  <div className="p-6">
                    <h3 className="font-semibold text-xl text-gray-900">{t(project.nameKey)}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;