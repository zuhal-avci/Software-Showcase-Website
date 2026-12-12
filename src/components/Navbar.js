import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import siteLogo from '../assets/siteLogo.jpeg';

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // YENİ: Mobil menüdeki dökümanlar alt menüsünün durumunu tutmak için
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
    setIsMobileDropdownOpen(false); // Ana menü kapanırken alt menü de kapansın
  };

  return (
    <nav className="bg-slate-50 text-gray-800 px-6 flex justify-between items-center border-b border-gray-200 shadow-sm sticky top-0 z-50 relative">
      <div className='py-3 flex justify-between items-center w-full'>
        {/* Logo */}
        <div>
          <Link to="/">
            <img src={siteLogo} alt={t('welcome')} className="h-10 w-auto" />
          </Link>
        </div>

        {/* --- MASAÜSTÜ MENÜ --- */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex gap-6 items-center text-sm font-medium text-gray-600">
            <li><Link to="/" className="hover:text-blue-600 transition-colors">{t('home')}</Link></li>
            <li><Link to="/about" className="hover:text-blue-600 transition-colors">{t('about')}</Link></li>
            
            <li 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors py-3">
                {t('documents')}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-200" style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div 
                className={`absolute top-full left-1/2 -translate-x-1/2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 transition-all duration-200 ease-out ${isDropdownOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
              >
                <Link to="/yonetmelikler" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{t('regulations')}</Link>
                <Link to="/standartlar" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">{t('standards')}</Link>
              </div>
            </li>
            
            <li><Link to="/contact" className="hover:text-blue-600 transition-colors">{t('contact')}</Link></li>
            <li><Link to="/references" className="hover:text-blue-600 transition-colors">{t('references')}</Link></li>
          </ul>

          <div className="w-px h-6 bg-gray-200"></div>

          <ul className="flex gap-4 items-center text-sm">
            {isLoggedIn ? (
              <li>
                <button onClick={handleSignOut} className="bg-red-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-red-700 transition-colors">
                  {t('signOut')}
                </button>
              </li>
            ) : (
              <>
                <li><Link to="/signin" className="font-semibold text-gray-600 hover:text-blue-600 transition-colors">{t('signIn')}</Link></li>
                <li><Link to="/signup" className="bg-slate-800 text-white font-semibold px-4 py-2 rounded-md hover:bg-slate-700 transition-colors">{t('signUp')}</Link></li>
              </>
            )}
            <li>
              <select onChange={(e) => changeLanguage(e.target.value)} className="bg-gray-200 border-transparent rounded px-2 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={i18n.language}>
                <option value="tr">TR</option>
                <option value="en">EN</option>
              </select>
            </li>
          </ul>
        </div>

        {/* --- HAMBURGER MENÜ BUTONU --- */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* --- MOBİL MENÜ PANELİ --- */}
      <div 
        className={`
          md:hidden absolute top-full left-0 w-full
          flex justify-end pr-6
          transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}
        `}
      >
        <ul className="w-64 bg-slate-50 rounded-lg shadow-lg border border-gray-200 flex flex-col items-center gap-2 p-4 max-h-[calc(100vh-100px)] overflow-y-auto">
          <li><Link to="/" onClick={handleMobileLinkClick} className="block w-full text-center py-2 hover:text-blue-600">{t('home')}</Link></li>
          <li><Link to="/about" onClick={handleMobileLinkClick} className="block w-full text-center py-2 hover:text-blue-600">{t('about')}</Link></li>
          
          {/* GÜNCELLENDİ: Mobil için açılır/kapanır Dökümanlar menüsü */}
          <li className="w-full">
            <button
              onClick={() => setIsMobileDropdownOpen(!isMobileDropdownOpen)}
              className="w-full flex justify-center items-center text-center py-2 hover:text-blue-600 gap-1"
            >
              {t('documents')}
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-300 ${isMobileDropdownOpen ? 'rotate-180' : ''}`} viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileDropdownOpen ? 'max-h-40' : 'max-h-0'}`}>
              <div className="pl-4 py-1 bg-slate-100 rounded-md mt-1">
                  <Link to="/yonetmelikler" onClick={handleMobileLinkClick} className="block w-full text-center py-2 text-sm text-gray-700 hover:text-blue-600">{t('regulations')}</Link>
                  <Link to="/standartlar" onClick={handleMobileLinkClick} className="block w-full text-center py-2 text-sm text-gray-700 hover:text-blue-600">{t('standards')}</Link>
              </div>
            </div>
          </li>

          <li><Link to="/contact" onClick={handleMobileLinkClick} className="block w-full text-center py-2 hover:text-blue-600">{t('contact')}</Link></li>
          <li><Link to="/references" onClick={handleMobileLinkClick} className="block w-full text-center py-2 hover:text-blue-600">{t('references')}</Link></li>
          
          <hr className="w-full my-2 border-gray-200"/>

          {isLoggedIn ? (
            <li>
              <button onClick={handleSignOut} className="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-red-700 transition-colors">
                {t('signOut')}
              </button>
            </li>
          ) : (
            <>
              <li><Link to="/signin" onClick={handleMobileLinkClick} className="font-semibold text-gray-600 hover:text-blue-600 py-2">{t('signIn')}</Link></li>
              <li>
                <Link to="/signup" onClick={handleMobileLinkClick} className="block w-full bg-slate-800 text-white font-semibold px-4 py-2 rounded-md hover:bg-slate-700 transition-colors">
                  {t('signUp')}
                </Link>
              </li>
            </>
          )}
          
          <li className='mt-2 w-full'>
            <select onChange={(e) => changeLanguage(e.target.value)} className="w-full bg-gray-200 border-transparent rounded px-2 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" defaultValue={i18n.language}>
              <option value="tr">TR</option>
              <option value="en">EN</option>
            </select>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;