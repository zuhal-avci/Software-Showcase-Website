import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';


import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';


const SignInPage = ({ setIsLoggedIn }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); 

    try {
      
      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);

      
      setIsLoggedIn(true);

      
      navigate('/');

    } catch (err) {
      console.error("Giriş sırasında hata:", err.code, err.message);
      
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('E-posta veya şifre hatalı. Lütfen kontrol edip tekrar deneyin.');
      } else {
        setError('Giriş sırasında bir hata oluştu.');
      }
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 sm:p-10">
          <h1 className="text-2xl font-semibold text-slate-800 mb-6 text-center">{t('signIn_page.title')}</h1>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('signIn_page.email_label')}</label>
              <input type="email" name="email" id="email" required value={credentials.email} className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_email')} onChange={handleInputChange} />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">{t('signIn_page.password_label')}</label>
              <input type="password" name="password" id="password" required value={credentials.password} className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder="••••••••" onChange={handleInputChange} />
            </div>
            
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
            
            <div className="flex items-center justify-end">
              <div className="text-sm">
                <Link to="/forgot-password" className="font-medium text-slate-600 hover:text-slate-800">
                  {t('signIn_page.forgot_password')}
                </Link>
              </div>
            </div>
            
            <div>
              <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors">
                {t('signIn_page.submit_button')}
              </button>
            </div>
          </form>
          
          <p className="mt-8 text-center text-sm text-slate-600">
            {t('signIn_page.no_account')}{' '}
            <Link to="/signup" className="font-semibold text-slate-800 hover:text-slate-600">
              {t('signIn_page.link_to_signup')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;