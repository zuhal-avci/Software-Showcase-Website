import React, { useState, useEffect } from 'react'; 
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { projectsData } from '../data/projectsData';
import { FaDownload } from 'react-icons/fa';
import PropertiesCover from '../assets/propertiesCover.png';

import { db, auth } from '../firebase';

import { doc, getDoc, setDoc, updateDoc, increment, serverTimestamp, collection, getDocs } from 'firebase/firestore';

const ProjectDetailPage = ({ isLoggedIn }) => {
  const { t } = useTranslation();
  const { projectId } = useParams();

  
  const [totalDownloads, setTotalDownloads] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const project = projectsData.find(p => p.id === projectId);

  
  useEffect(() => {
    const fetchTotalDownloads = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'downloads'));
        let sum = 0;
        querySnapshot.forEach((doc) => {
          sum += doc.data().toplamIndirme || 0;
        });
        setTotalDownloads(sum);
      } catch (error) {
        console.error("Toplam indirme sayısı alınırken hata oluştu: ", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTotalDownloads();
  }, []); 

  const handleDownload = async () => {
    const user = auth.currentUser;
    if (!user) {
      alert(t('project_detail_page.download_login_required'));
      return;
    }

    const downloadDocRef = doc(db, 'downloads', user.uid);

    try {
      const docSnap = await getDoc(downloadDocRef);

      if (docSnap.exists()) {
        await updateDoc(downloadDocRef, {
          toplamIndirme: increment(1),
          sonIndirmeTarihi: serverTimestamp()
        });
      } else {
        await setDoc(downloadDocRef, {
          kullaniciEmail: user.email,
          toplamIndirme: 1,
          sonIndirmeTarihi: serverTimestamp()
        });
      }
      
      setTotalDownloads(prevCount => prevCount + 1);
    } catch (error) {
      console.error("İndirme kaydı güncellenirken hata oluştu: ", error);
      alert(t('project_detail_page.download_log_error'));
    }
  };

  if (!project) {
    return <div className="text-center p-16">{t('project_not_found')}</div>;
  }

  const getYoutubeVideoId = (url) => {
    let videoId = '';
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(regex);
    if (match) { videoId = match[1]; }
    return videoId;
  };

  const videoId = getYoutubeVideoId(project.youtubeUrl);
  const embedUrl = `https://www.youtube.com/embed/${videoId}?rel=0`;

  if (!videoId) {
    return <div className="text-center p-16">Geçersiz YouTube URL'i.</div>;
  }

  return (
    <div className="bg-slate-50">
      <div 
        className="h-64 w-full bg-cover bg-center" 
        style={{ backgroundImage: `url(${PropertiesCover})` }}
      ></div>
      <div className="relative -mt-24">
        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10">
            <div className="text-center">
              <h1 className="inline-block px-6 py-2 text-center text-3xl sm:text-4xl font-bold text-gray-900">
                {t(project.titleKey)}
              </h1>
            </div>
            <p className="mt-6 text-lg text-gray-700 leading-relaxed mb-12">
              {t(project.descriptionKey)}
            </p>
            <div className="aspect-w-16 aspect-h-9 rounded-lg shadow-lg overflow-hidden">
              <iframe src={embedUrl} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="w-full h-full"></iframe>
            </div>
            
            <div className="text-center mt-12">
              {isLoggedIn ? (
                <a 
                  href="https://easyroad.com.tr/EasyRoad.exe" 
                  download 
                  onClick={handleDownload}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-slate-800 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-slate-700 transition-colors"
                >
                  <FaDownload />
                  {t('download_app')}
                </a>
              ) : (
                <div className="inline-block" title={t('download_tooltip')}>
                  <button disabled className="inline-flex items-center gap-3 px-8 py-4 bg-gray-400 text-white font-bold text-lg rounded-lg cursor-not-allowed">
                    <FaDownload />
                    {t('download_app')}
                  </button>
                  <p className="text-sm text-gray-500 mt-2">{t('download_tooltip')}</p>
                </div>
              )}

              {}
              <div className="mt-4 text-sm text-slate-500">
                {isLoading ? (
                  <div className="h-5 w-48 bg-slate-200 rounded-md mx-auto animate-pulse"></div>
                ) : (
                  
                  <span>
                    {t('project_detail_page.total_downloads_text', { count: totalDownloads })}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;