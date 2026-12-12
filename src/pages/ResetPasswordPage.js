import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; 

import { auth } from '../firebase';
import { confirmPasswordReset, verifyPasswordResetCode } from 'firebase/auth';

const ResetPasswordPage = () => {
  const { t } = useTranslation(); 
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isValidCode, setIsValidCode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const actionCode = searchParams.get('oobCode');

  useEffect(() => {
    if (!actionCode) {
     
      setError(t('errors.invalid_code'));
      setIsLoading(false);
      return;
    }
    
    verifyPasswordResetCode(auth, actionCode)
      .then(() => {
        setIsValidCode(true);
        setIsLoading(false);
      })
      .catch(() => {
        setError(t('errors.invalid_code'));
        setIsLoading(false);
      });
  }, [actionCode, t]); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (newPassword !== confirmPassword) {
      setError(t('errors.passwords_dont_match'));
      return;
    }
    if (!actionCode) {
      setError(t('errors.invalid_code'));
      return;
    }

    try {
      await confirmPasswordReset(auth, actionCode, newPassword);
      setMessage(t('reset_password_page.success_message'));
      setTimeout(() => {
        navigate('/signin');
      }, 3000);
    } catch (err) {
      console.error("Şifre değiştirme hatası:", err.code);
      setError(t('errors.invalid_code'));
    }
  };

  if (isLoading) {
    return <div className="text-center p-10">{t('reset_password_page.checking_link')}</div>;
  }

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 sm:p-10">
          {}
          <h1 className="text-2xl font-semibold text-slate-800 mb-6 text-center">{t('reset_password_page.title')}</h1>
          
          {isValidCode ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="newPassword" className="block text-sm font-medium text-slate-700 mb-1">{t('reset_password_page.new_password_label')}</label>
                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm"
                />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-1">{t('reset_password_page.confirm_password_label')}</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm"
                />
              </div>
              
              {error && <p className="text-sm text-red-600 text-center">{error}</p>}
              {message && <p className="text-sm text-green-600 text-center">{message}</p>}
              
              <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700">
                  {t('reset_password_page.submit_button')}
                </button>
              </div>
            </form>
          ) : (
             <p className="text-sm text-red-600 text-center">{error}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;