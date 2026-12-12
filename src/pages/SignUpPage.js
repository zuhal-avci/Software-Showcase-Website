import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';

import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore"; 

const SignUpPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    country: '',
    address: '',
    company: ''
  });
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const { firstName, lastName, email, password, country, address, company } = formData;

    if (!firstName || !lastName || !email || !password) {
        setError(t('errors.all_fields_required'));
        return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        ad: firstName,
        soyad: lastName,
        email: email,
        ulke: country,
        adres: address,
        sirket: company,
        kayitTarihi: serverTimestamp(),
        lisansDurumu: 'ucretsiz'
      });

      navigate('/');

    } catch (err) {
      console.error("Kayıt sırasında hata: ", err.code, err.message);
      if (err.code === 'auth/email-already-in-use') {
        setError(t('errors.email_in_use'));
      } else if (err.code === 'auth/weak-password') {
        setError(t('errors.weak_password'));
      } else {
        setError(t('errors.signup_generic'));
      }
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen flex flex-col justify-center items-center p-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 sm:p-10">
          <h1 className="text-2xl font-bold text-slate-900 mb-6 text-center">{t('signUp_page.title')}</h1>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.firstName_label')}</label>
                <input type="text" name="firstName" id="firstName" required className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_firstName')} onChange={handleInputChange} />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.lastName_label')}</label>
                <input type="text" name="lastName" id="lastName" required className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_lastName')} onChange={handleInputChange} />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.email_label')}</label>
              <input type="email" name="email" id="email" required className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_email')} onChange={handleInputChange} />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.password_label')}</label>
              <input type="password" name="password" id="password" required className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_password')} onChange={handleInputChange} />
            </div>
            <div>
               <label htmlFor="country" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.country_label')}</label>
               <select name="country" id="country" className="mt-1 block w-full px-4 py-2.5 border border-slate-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" onChange={handleInputChange}>
                  <option value="">Lütfen seçin...</option>
                  <option value="TR">Türkiye</option>
                  <option value="US">United States</option>
               </select>
            </div>
            <div>
               <label htmlFor="address" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.address_label')}</label>
               <textarea name="address" id="address" rows="3" className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_address')} onChange={handleInputChange}></textarea>
            </div>
            <div>
               <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1">{t('signUp_page.company_label')}</label>
               <textarea name="company" id="company" rows="2" className="mt-1 block w-full px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-500 transition" placeholder={t('signUp_page.placeholder_company')} onChange={handleInputChange}></textarea>
            </div>
            
            {error && <p className="text-sm text-red-600 text-center">{error}</p>}

            <div>
              <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors">
                {t('signUp_page.submit_button')}
              </button>
            </div>
          </form>
          
          <p className="mt-8 text-center text-sm text-slate-600">
            {t('signUp_page.has_account')}{' '}
            <Link to="/signin" className="font-semibold text-slate-800 hover:text-slate-600">
              {t('signUp_page.link_to_signin')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;