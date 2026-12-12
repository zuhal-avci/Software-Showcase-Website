import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import './RegulationsPage.css'; 


const regulationsData = [
    { 
      name: 'geometric_design_highways_and_streets_aashto', 
      path: '/documents/geometric_design_highways_and_streets_aashto.pdf' 
    },
    
];



const DocumentList = React.memo(({ documents, onDocumentClick, isLoggedIn, t }) => (
  <ul className="document-list">
    {documents.map((doc) => (
      <li key={doc.name} className={`document-item ${!isLoggedIn ? 'disabled' : ''}`} onClick={() => isLoggedIn && onDocumentClick(doc)} title={!isLoggedIn ? t('documents_page.login_tooltip', 'Giriş yapmalısınız') : doc.name}>
        <span className="document-name">{doc.name}</span>
      </li>
    ))}
  </ul>
));

const LoginWarning = ({ t }) => (
  <div className="permanent-login-warning">
    <svg className="warning-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.636-1.21 2.852-1.21 3.488 0l6.066 11.578c.67 1.28-.35 2.823-1.744 2.823H3.934c-1.394 0-2.414-1.543-1.744-2.823L8.257 3.099zM9 13a1 1 0 112 0 1 1 0 01-2 0zm1-5a1 1 0 00-1 1v2a1 1 0 102 0V9a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
    <span>{t('documents_page.login_warning', 'Dökümanları görüntülemek için lütfen giriş yapınız.')}</span>
  </div>
);

const DesktopHeader = ({ onGoBack, t }) => (
    <div className="back-button-wrapper">
      <button onClick={onGoBack} className="back-button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg><span>{t('documents_page.all_documents', 'Tüm Dökümanlar')}</span></button>
    </div>
);

const MobileUI = ({ onToggleDrawer, isDrawerOpen, onDocumentClick, isLoggedIn, t }) => (
  <div className="mobile-ui-elements">
    <div className="mobile-action-bar"><button onClick={onToggleDrawer}><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg><span>{t('documents_page.show_list', 'Listeyi Göster')}</span></button></div>
    <div className={`mobile-drawer ${isDrawerOpen ? 'open' : ''}`}>
      <div className="drawer-backdrop" onClick={onToggleDrawer}></div>
      <div className="drawer-content">
        <div className="drawer-header"><h2>{t('documents_page.title', 'Yönetmelikler')}</h2><button onClick={onToggleDrawer} className="close-drawer-btn"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button></div>
        <DocumentList documents={regulationsData} onDocumentClick={onDocumentClick} isLoggedIn={isLoggedIn} t={t} />
      </div>
    </div>
  </div>
);



function RegulationsPage({ isLoggedIn }) {
  const { t } = useTranslation();
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const handleDocumentClick = useCallback((doc) => { setSelectedPdf(doc); setIsMobileDrawerOpen(false); }, []);
  const handleGoBackToList = useCallback(() => { setSelectedPdf(null); }, []);
  const toggleMobileDrawer = useCallback(() => { setIsMobileDrawerOpen(prev => !prev); }, []);

  useEffect(() => {
    const isModalOpen = selectedPdf || isMobileDrawerOpen;
    const isMobile = window.innerWidth < 1024;
    if (isModalOpen && isMobile) { document.body.style.overflow = 'hidden'; } 
    else { document.body.style.overflow = 'auto'; }
    return () => { document.body.style.overflow = 'auto'; };
  }, [selectedPdf, isMobileDrawerOpen]);

  const containerClasses = `documents-page-layout ${selectedPdf ? 'viewing-mode' : 'selection-mode'}`;

  return (
    <div className={containerClasses}>
      <div className="list-panel">
        {selectedPdf ? (<DesktopHeader onGoBack={handleGoBackToList} t={t} />) : (
           <div className="list-header">
            <h1>Yönetmelikler</h1>
            <p>İlgili kanun ve yönetmeliklere buradan ulaşabilirsiniz.</p>
          </div>
        )}
        {!isLoggedIn && <LoginWarning t={t} />}
        <DocumentList documents={regulationsData} onDocumentClick={handleDocumentClick} isLoggedIn={isLoggedIn} t={t} />
      </div>

      {selectedPdf && (
        <div className="pdf-viewer-container">
          <iframe src={`${selectedPdf.path}#view=FitH&toolbar=0`} title={selectedPdf.name} className="pdf-iframe" />
        </div>
      )}
      
      {selectedPdf && (
        <MobileUI onToggleDrawer={toggleMobileDrawer} isDrawerOpen={isMobileDrawerOpen} onDocumentClick={handleDocumentClick} isLoggedIn={isLoggedIn} t={t} />
      )}
    </div>
  );
}

export default RegulationsPage;