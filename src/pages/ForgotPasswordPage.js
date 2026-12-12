import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { auth } from '../firebase';
import { sendPasswordResetEmail } from 'firebase/auth';

const ForgotPasswordPage = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      await sendPasswordResetEmail(auth, email);
      
      setMessage(t('forgot_password_page.success_message'));
    } catch (err) {
      console.error("Şifre sıfırlama hatası:", err.code);
      
      if (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') {
        setError(t('errors.user_not_found'));
      } else {
        setError(t('errors.generic_error'));
      }
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 sm:p-10">
          {}
          <h1 className="text-2xl font-semibold text-slate-800 mb-2 text-center">{t('forgot_password_page.title')}</h1>
          <p className="text-center text-slate-600 mb-6 text-sm">{t('forgot_password_page.subtitle')}</p>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('signIn_page.email_label')}</label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" 
                placeholder={t('signUp_page.placeholder_email')} 
              />
            </div>
            
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}
            {message && <p className="text-sm text-green-600 text-center">{message}</p>}
            
            <div>
              <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors">
                {t('forgot_password_page.submit_button')}
              </button>
            </div>
          </form>
          
          <p className="mt-8 text-center text-sm text-slate-600">
            <Link to="/signin" className="font-semibold text-slate-800 hover:text-slate-600">
              {t('forgot_password_page.back_to_login')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;