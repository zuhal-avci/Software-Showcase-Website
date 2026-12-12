import React, { useState, useEffect, useCallback } from 'react'; 
import { useTranslation } from 'react-i18next';
import './DocumentsPage.css';


const documentsData = [
  { name: 'TS_12254_ŞEHİR İÇİ YOLLAR - YOLDA VE YOL KENARINDA YAPILAN İNŞAAT VE TAMİRAT İŞLERİNDE ALINACAK EMNİYET', path: '/documents/TS_12254_ŞEHİR İÇİ YOLLAR - YOLDA VE YOL KENARINDA YAPILAN İNŞAAT VE TAMİRAT İŞLERİNDE ALINACAK EMNİYET.pdf' },
  { name: 'TS_12574 ŞEHİRİÇİ YOLLAR - RAYLI TAŞIMA SİSTEMLERİ BÖLÜM 10  İSTASYON İÇİ İŞARET VE GRAFİK TASARIM KURA', path: '/documents/TS_12574 ŞEHİRİÇİ YOLLAR - RAYLI TAŞIMA SİSTEMLERİ BÖLÜM 10  İSTASYON İÇİ İŞARET VE GRAFİK TASARIM KURA.pdf' },
  { name: 'TS_12576- ŞEHİR İÇİ YOLLAR - KALDIRIM VE YAYA GEÇİTLERİNDE ULAŞILABİLİRLİK İÇİN YAPISAL ÖNLEMLER VE', path: '/documents/TS_12576- ŞEHİR İÇİ YOLLAR - KALDIRIM VE YAYA GEÇİTLERİNDE ULAŞILABİLİRLİK İÇİN YAPISAL ÖNLEMLER VE.pdf' },
  { name: 'TS_11783- ŞEHİR İÇİ YOLLAR - OTOBÜS DURAKLARI YER SEÇİMİ', path: '/documents/TS_11783- ŞEHİR İÇİ YOLLAR - OTOBÜS DURAKLARI YER SEÇİMİ.pdf' },
  { name: 'TS_ISO_7010- GRAFİK SEMBOLLER – EMNİYET İLE İLGİLİ RENK VE', path: '/documents/TS_ISO_7010- GRAFİK SEMBOLLER – EMNİYET İLE İLGİLİ RENK VE.pdf' },
  { name: 'TS_12174- ŞEHİR İÇİ YOLLAR - YAYA YOLU VE YAYA BÖLGELERİ ', path: '/documents/TS_12174- ŞEHİR İÇİ YOLLAR - YAYA YOLU VE YAYA BÖLGELERİ.pdf' },
  { name: 'TS_10839_ŞEHİR İÇİ YOLLAR - KAVŞAKLARDA BİSİKLET YOLU GEÇİŞLERİ (YENİ) ', path: '/documents/TS_10839_ŞEHİR İÇİ YOLLAR - KAVŞAKLARDA BİSİKLET YOLU GEÇİŞLERİ (YENİ).pdf' },
  { name: 'TS_11784- ŞEHİR İÇİ YOLLAR-IŞIK KONTROLSUZ', path: '/documents/TS_11784- ŞEHİR İÇİ YOLLAR-IŞIK KONTROLSUZ.pdf' },
  { name: 'TS_12342_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 4 BAKIM, ONARIM ATÖLYELERİ VE DEPO TASARIM KURA ', path: '/documents/TS_12342_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 4 BAKIM, ONARIM ATÖLYELERİ VE DEPO TASARIM KURA.pdf' },
  { name: 'TS_11781-Şehiriçi Yollar - Zirve Pik Saat Trafik Akımı Hesaplama Kuralları', path: '/documents/TS_11781-Şehiriçi Yollar - Zirve Pik Saat Trafik Akımı Hesaplama Kuralları.pdf' },
  { name: 'TS_12186_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 2 YER ÜSTÜ İSTASYON TESİSLERİ TASARIM KURALLARI', path: '/documents/TS_12186_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 2 YER ÜSTÜ İSTASYON TESİSLERİ TASARIM KURALLARI.pdf' },
  { name: 'TS_8146- ŞEHİRİÇİ YOL VE MEYDAN AĞAÇLANDIRMA KURALLARI ', path: '/documents/TS_8146- ŞEHİRİÇİ YOL VE MEYDAN AĞAÇLANDIRMA KURALLARI.pdf' },
  { name: 'TS_9826 ŞEHİRİÇİ YOLLAR BİSİKLET YOLLARI (YENİ) ', path: '/documents/TS_9826 ŞEHİRİÇİ YOLLAR BİSİKLET YOLLARI (YENİ).pdf' },
  { name: 'TS_12127_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 1 YER ALTI İSTASYON TESİSLERİ TASARIM KURALLARI ', path: '/documents/TS_12127_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 1 YER ALTI İSTASYON TESİSLERİ TASARIM KURALLARI.pdf' },
  { name: 'TS_ISO_23599- GÖRME ÖZÜRLÜ VEYA AZ GÖRENLER İÇİN YARDIMCI ', path: '/documents/TS_ISO_23599- GÖRME ÖZÜRLÜ VEYA AZ GÖRENLER İÇİN YARDIMCI.pdf' },
  { name: 'TS_ISO_23599-engellitaslari', path: '/documents/TS_ISO_23599-engellitaslari.pdf' },
  { name: 'TS_12460_ŞEHİRİÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 5 ÖZÜRLÜ VE YAŞLILAR İÇİN TESİSLERDE TASARIM KUR ', path: '/documents/TS_12460_ŞEHİRİÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 5 ÖZÜRLÜ VE YAŞLILAR İÇİN TESİSLERDE TASARIM KUR.pdf' },
  { name: 'TS_9111 - ÖZÜRLÜ İNSANLARIN İKAMET EDECEĞİ BİNALARIN DÜZENLENMESİ KURALLARI ', path: '/documents/TTS_9111 - ÖZÜRLÜ İNSANLARIN İKAMET EDECEĞİ BİNALARIN DÜZENLENMESİ KURALLARI.pdf' },
  { name: 'TS_10551-ŞEHİRİÇİ YOLLAR - OTOLAR İÇİN OTOPARK TASARIM KURALLARI ', path: '/documents/TS_10551-ŞEHİRİÇİ YOLLAR - OTOLAR İÇİN OTOPARK TASARIM KURALLARI.pdf' },
  { name: 'TS_11922-YANGIN ÖNLEME - AÇIK VE KAPALI OTOPARKLARDA - GENEL', path: '/documents/TS_11922-YANGIN ÖNLEME - AÇIK VE KAPALI OTOPARKLARDA - GENEL.pdf' },
  { name: 'TS_9881- ARAÇ PARK YERLERİ - SINIFLANDIRMA, YAPIM VE İŞLETME', path: '/documents/TS_9881- ARAÇ PARK YERLERİ - SINIFLANDIRMA, YAPIM VE İŞLETME.pdf' },
  { name: 'TS_10155- ŞEHİR İÇİ YOLLAR - REFÜJLER VE U DÖNÜŞÜ TESİSLERİ ', path: '/documents/TS_10155- ŞEHİR İÇİ YOLLAR - REFÜJLER VE U DÖNÜŞÜ TESİSLERİ.pdf' },
  { name: 'TS_11594- ŞEHİRLERARASI OTOBÜS İŞLETMECİLİĞİ - TERMİNAL ', path: '/documents/TS_11594- ŞEHİRLERARASI OTOBÜS İŞLETMECİLİĞİ - TERMİNAL.pdf' },
  { name: 'TS_11782_ŞEHİR İÇİ YOLLAR - BİSİKLET PARK TESİSLERİ TASARIM KURALLARI ', path: '/documents/TS_11782_ŞEHİR İÇİ YOLLAR - BİSİKLET PARK TESİSLERİ TASARIM KURALLARI.pdf' },
  { name: 'TS_12575 ŞEHİRİÇİ YOLLAR - RAYLI TAŞIMA SİSTEMLERİ BÖLÜM 11  SİSTEM BİLGİ VE İLAN PANOLARI GENEL KURALL ', path: '/documents/TS_12575 ŞEHİRİÇİ YOLLAR - RAYLI TAŞIMA SİSTEMLERİ BÖLÜM 11  SİSTEM BİLGİ VE İLAN PANOLARI GENEL KURALL.pdf' },
  { name: 'TS_ISO_3864-1- GRAFİK SEMBOLLER - EMNİYET İLE İLGİLİ RENK VE ', path: '/documents/TS_ISO_3864-1- GRAFİK SEMBOLLER - EMNİYET İLE İLGİLİ RENK VE.pdf' },
  { name: 'TS_8022_ŞEHİR İÇİ YOLLAR-YAYA ALT GEÇİTLERİ ', path: '/documents/TS_8022_ŞEHİR İÇİ YOLLAR-YAYA ALT GEÇİTLERİ.pdf' },
  { name: 'TS_11784_T1- Şehiriçi Yollar - Işık Kontrolsuz Hemzemin', path: '/documents/TS_11784_T1- Şehiriçi Yollar - Işık Kontrolsuz Hemzemin.pdf' },
  { name: 'TS_7768_ŞEHİR İÇİ YOLLAR - PELİKAN YAYA GEÇİTLERİ. YAPIM VE İŞLEYİŞ KURALLARI', path: '/documents/TS_7768_ŞEHİR İÇİ YOLLAR - PELİKAN YAYA GEÇİTLERİ. YAPIM VE İŞLEYİŞ KURALLARI.pdf' },
  { name: 'TS_9827_ŞEHİR İÇİ YOLLARI -YAYA KORKULUKLARI, YAYA KALDIRIMI İÇİN (Metal)-YER SEÇİMİ VE TASARIM KURALLA', path: '/documents/TS_9827_ŞEHİR İÇİ YOLLARI -YAYA KORKULUKLARI, YAYA KALDIRIMI İÇİN (Metal)-YER SEÇİMİ VE TASARIM KURALLA.pdf' },
  { name: 'TS_12637 ŞEHİRİÇİ YOLLAR - RAYLI TAŞIMA SİSTEMLERİ BÖLÜM 22  BİLETLENDİRME SİSTEMİ TASARIM KURALLARI ', path: '/documents/TS_12637 ŞEHİRİÇİ YOLLAR - RAYLI TAŞIMA SİSTEMLERİ BÖLÜM 22  BİLETLENDİRME SİSTEMİ TASARIM KURALLARI.pdf' },
  { name: 'TS_ISO_23600- GÖRME ENGELLİLER İLE GÖRME VE İŞİTME ', path: '/documents/TS_ISO_23600- GÖRME ENGELLİLER İLE GÖRME VE İŞİTME.pdf' },
  { name: 'TS_7769- ŞEHİRİÇİ YOLLAR - KAVŞAKLARA AİT TARİFLER', path: '/documents/TS_7769- ŞEHİRİÇİ YOLLAR - KAVŞAKLARA AİT TARİFLER.pdf' },
  { name: 'TS_7937- ŞEHİR İÇİ YOLLARI -YAYA KALDIRIMI BOYUTLANDIRMA VE YAPIM', path: '/documents/TS_7937- ŞEHİR İÇİ YOLLARI -YAYA KALDIRIMI BOYUTLANDIRMA VE YAPIM.pdf' },
  { name: 'TS_7635_ŞEHİRİÇİ YOLLAR - YAYA GEÇİTLERİ SEÇİM ESASLARI ', path: '/documents/TS_7635_ŞEHİRİÇİ YOLLAR - YAYA GEÇİTLERİ SEÇİM ESASLARI.pdf' },
  { name: 'TS_8443_ŞEHİR İÇİ YOLLAR - YOL ALTYAPISI', path: '/documents/TS_8443_ŞEHİR İÇİ YOLLAR - YOL ALTYAPISI.pdf' },
  { name: 'TS_8503- ŞEHİRİÇİ YOLLAR - KAVŞAK TİPİ SEÇİM KRİTERLERİ ', path: '/documents/TS_8503- ŞEHİRİÇİ YOLLAR - KAVŞAK TİPİ SEÇİM KRİTERLERİ.pdf' },
  { name: 'TS_12525 Yangın Önleme - Metro ve Hafif Raylı Sistemler ', path: '/documents/TS_12525 Yangın Önleme - Metro ve Hafif Raylı Sistemler.pdf' },
  { name: 'TS_12716- ŞEHİR İÇİ YOLLAR - YAYA KALDIRIMLARINDAKİ KORUYUCU ENGELLER İÇİN TASARIM KURALLARI ', path: '/documents/TS_12461_ŞEHİRİÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 8  İSTASYON TANITIM SEMBOLLERİ TASARIM VE YERLEŞ.pdf' },
  { name: 'TSE_K_16_TÜMSEKLER (KASİSLER) HIZ KESİCİ VE YÜKSELTİLMİŞ YAYA GEÇİDİ', path: '/documents/TSE_K_16_TÜMSEKLER (KASİSLER) HIZ KESİCİ VE YÜKSELTİLMİŞ YAYA GEÇİDİ.pdf' },
  { name: 'TS_12461_ŞEHİRİÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 8  İSTASYON TANITIM SEMBOLLERİ TASARIM VE YERLEŞ ', path: '/documents/TS_12461_ŞEHİRİÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 8  İSTASYON TANITIM SEMBOLLERİ TASARIM VE YERLEŞ.pdf' },
  { name: 'TS_12511_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 7 ULAŞIM SİSTEMİ SEMBOLÜ TASARIM VE YERLEŞTİRME', path: '/documents/TS_12511_ŞEHİR İÇİ YOLLAR-RAYLI TAŞIMA SİSTEMLERİ-BÖLÜM 7 ULAŞIM SİSTEMİ SEMBOLÜ TASARIM VE YERLEŞTİRME.pdf' },
  { name: 'TS_13010-OTOPARKÇI', path: '/documents/TS_13010-OTOPARKÇI.pdf' },
];

const DocumentList = React.memo(({ documents, onDocumentClick, isLoggedIn, t }) => (
  <ul className="document-list">
    {documents.map((doc) => (
      <li
        key={doc.name}
        className={`document-item ${!isLoggedIn ? 'disabled' : ''}`}
        onClick={() => isLoggedIn && onDocumentClick(doc)}
        title={!isLoggedIn ? t('documents_page.login_tooltip', 'Giriş yapmalısınız') : doc.name}
      >
        <span className="document-name">{doc.name}</span>
      </li>
    ))}
  </ul>
));

const LoginWarning = ({ t }) => (
  <div className="permanent-login-warning">
    <svg className="warning-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M8.257 3.099c.636-1.21 2.852-1.21 3.488 0l6.066 11.578c.67 1.28-.35 2.823-1.744 2.823H3.934c-1.394 0-2.414-1.543-1.744-2.823L8.257 3.099zM9 13a1 1 0 112 0 1 1 0 01-2 0zm1-5a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
    <span>{t('documents_page.login_warning', 'Dökümanları görüntülemek için lütfen giriş yapınız.')}</span>
  </div>
);

const DesktopHeader = ({ onGoBack, t }) => (
    <div className="back-button-wrapper">
      <button onClick={onGoBack} className="back-button">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
        <span>{t('documents_page.all_documents', 'Tüm Dökümanlar')}</span>
      </button>
    </div>
);

const MobileUI = ({ onToggleDrawer, isDrawerOpen, onDocumentClick, isLoggedIn, t }) => (
  <div className="mobile-ui-elements">
    <div className="mobile-action-bar">
      <button onClick={onToggleDrawer}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
        <span>{t('documents_page.show_list', 'Listeyi Göster')}</span>
      </button>
    </div>
    <div className={`mobile-drawer ${isDrawerOpen ? 'open' : ''}`}>
      <div className="drawer-backdrop" onClick={onToggleDrawer}></div>
      <div className="drawer-content">
        <div className="drawer-header">
          <h2>{t('documents_page.title', 'Teknik Dökümanlar')}</h2>
          <button onClick={onToggleDrawer} className="close-drawer-btn">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <DocumentList documents={documentsData} onDocumentClick={onDocumentClick} isLoggedIn={isLoggedIn} t={t} />
      </div>
    </div>
  </div>
);

// --- Ana Bileşen: DocumentsPage ---
function DocumentsPage({ isLoggedIn }) {
  const { t } = useTranslation();
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const handleDocumentClick = useCallback((doc) => {
    setSelectedPdf(doc);
    setIsMobileDrawerOpen(false);
  }, []);

  const handleGoBackToList = useCallback(() => {
    setSelectedPdf(null);
  }, []);

  const toggleMobileDrawer = useCallback(() => {
    setIsMobileDrawerOpen(prev => !prev);
  }, []);

  useEffect(() => {
    const isModalOpen = selectedPdf || isMobileDrawerOpen;
    const isMobile = window.innerWidth < 1024; // Bu değeri CSS'teki kırılma noktası ile aynı tutun
    if (isModalOpen && isMobile) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedPdf, isMobileDrawerOpen]);

  const containerClasses = `documents-page-layout ${selectedPdf ? 'viewing-mode' : 'selection-mode'}`;

  return (
    <div className={containerClasses}>
      {/* Liste Paneli */}
      <div className="list-panel">
        {selectedPdf && (
            <DesktopHeader onGoBack={handleGoBackToList} t={t} />
        )}
        {!selectedPdf && (
           <div className="list-header">
            <h1>{t('documents_page.title', 'Teknik Dökümanlar')}</h1>
            <p>{t('documents_page.description', 'İhtiyacınız olan teknik standart ve yönetmeliklere buradan ulaşabilirsiniz.')}</p>
          </div>
        )}
        {!isLoggedIn && <LoginWarning t={t} />}
        <DocumentList
            documents={documentsData}
            onDocumentClick={handleDocumentClick}
            isLoggedIn={isLoggedIn}
            t={t}
        />
      </div>

      {/* PDF Görüntüleyici */}
      {selectedPdf && (
        <div className="pdf-viewer-container">
          <iframe
            src={`${selectedPdf.path}#view=FitH&toolbar=0`}
            title={selectedPdf.name}
            className="pdf-iframe"
          />
        </div>
      )}
      
      {/* Mobil Arayüz Elemanları */}
      {selectedPdf && (
        <MobileUI
          onToggleDrawer={toggleMobileDrawer}
          isDrawerOpen={isMobileDrawerOpen}
          onDocumentClick={handleDocumentClick}
          isLoggedIn={isLoggedIn}
          t={t}
        />
      )}
    </div>
  );
}

export default DocumentsPage;