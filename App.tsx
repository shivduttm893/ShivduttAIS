import React, { useState, useCallback } from 'react';
import { Icons, INITIAL_DATA, Contact, TRANSLATIONS, Language } from './constants';
import Modal from './components/Modal';
import Tooltip from './components/Tooltip';
import ContactModal from './components/ContactModal';
import CreateContactModal from './components/CreateContactModal';
import OverviewEditModal from './components/OverviewEditModal';

const App: React.FC = () => {
    const [language, setLanguage] = useState<Language>('en');
    const [data, setData] = useState(INITIAL_DATA);
    const [editModal, setEditModal] = useState<{ field: keyof typeof INITIAL_DATA | '', titleKey: string, value: string } | null>(null);
    const [overviewEdit, setOverviewEdit] = useState<{ field: keyof typeof INITIAL_DATA | '', titleKey: string } | null>(null);
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [isCreateContactOpen, setIsCreateContactOpen] = useState(false);

    const t = useCallback((key: string) => {
      return TRANSLATIONS[language][key] || key;
    }, [language]);

    const openEdit = (field: keyof typeof INITIAL_DATA, titleKey: string) => {
        if (field === 'pseSpoc') {
          setIsContactModalOpen(true);
        } else if (['privateSectorOverview', 'additionalResults', 'plannedActivities'].includes(field)) {
          setOverviewEdit({ field, titleKey });
        } else {
          setEditModal({ field, titleKey, value: String(data[field]) });
        }
    };

    const handleSave = () => {
        if (editModal && editModal.field) {
            setData(prev => ({
                ...prev,
                [editModal.field]: editModal.value
            }));
        }
        setEditModal(null);
    };

    const handleOverviewSave = (newValue: string) => {
      if (overviewEdit && overviewEdit.field) {
        setData(prev => ({
          ...prev,
          [overviewEdit.field]: newValue
        }));
      }
      setOverviewEdit(null);
    };

    const handleContactSelect = (contact: Contact) => {
      setData(prev => ({
        ...prev,
        pseSpoc: contact.name.split(' (')[0]
      }));
      setIsContactModalOpen(false);
    };

    const handleCreateContact = (name: string) => {
      if (name.trim()) {
        setData(prev => ({
          ...prev,
          pseSpoc: name
        }));
      }
      setIsCreateContactOpen(false);
      setIsContactModalOpen(false);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <div className="flex flex-1 p-8 mx-auto pt-10 gap-16">
                <div className="flex-1 max-w-5xl">
                    <header className="mb-8">
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold text-theme">{data.title}</h1>
                            <button onClick={() => openEdit('title', 'edit_title')} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <Icons.Edit />
                            </button>
                        </div>
                        
                        <div className="mt-4 flex flex-col gap-1">
                            <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                                {t('pse_spoc_label')} 
                                <Tooltip text={t('spoc_tooltip')}>
                                    <Icons.Info />
                                </Tooltip>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-theme font-bold text-sm underline cursor-pointer hover:text-[#b80014]">{data.pseSpoc}</span>
                                <button onClick={() => openEdit('pseSpoc', 'select_contact')} className="text-gray-400 hover:text-gray-600">
                                    <Icons.Edit />
                                </button>
                            </div>
                        </div>
                    </header>

                    <div className="space-y-8 mb-12">
                        <h2 className="text-theme font-bold text-[15px] border-b border-gray-100 pb-2">{t('section_1_title')}</h2>
                        
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-bold text-gray-700">{t('field_overview')}</span>
                                <Tooltip text={t('field_overview_tooltip')}>
                                    <Icons.Info />
                                </Tooltip>
                                <button onClick={() => openEdit('privateSectorOverview', 'field_overview')} className="text-gray-400 hover:text-gray-600">
                                    <Icons.Edit />
                                </button>
                            </div>
                            <div className="section-box scrollbar-visible whitespace-pre-wrap">
                                {data.privateSectorOverview}
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-bold text-gray-700">{t('field_results')}</span>
                                <Tooltip text={t('field_results_tooltip')}>
                                    <Icons.Info />
                                </Tooltip>
                                <button onClick={() => openEdit('additionalResults', 'field_results')} className="text-gray-400 hover:text-gray-600">
                                    <Icons.Edit />
                                </button>
                            </div>
                            <div className="section-box scrollbar-visible whitespace-pre-wrap">
                                {data.additionalResults}
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-xs font-bold text-gray-700">{t('field_activities')}</span>
                                <Tooltip text={t('field_activities_tooltip')}>
                                    <Icons.Info />
                                </Tooltip>
                                <button onClick={() => openEdit('plannedActivities', 'field_activities')} className="text-gray-400 hover:text-gray-600">
                                    <Icons.Edit />
                                </button>
                            </div>
                            <div className="section-box scrollbar-visible whitespace-pre-wrap">
                                {data.plannedActivities}
                            </div>
                        </div>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-theme font-bold text-[15px] border-b border-gray-100 pb-2 mb-4">{t('section_2_title')}</h2>
                        <button className="bg-theme text-white px-5 py-2.5 font-bold text-[13px] rounded-sm flex items-center gap-2 hover:bg-[#b80014] transition-colors shadow-sm">
                            {t('next_step_btn')}
                        </button>
                    </div>

                    <div className="mt-16 text-[11px] text-gray-400 space-y-1">
                        {data.history.map(log => (
                            <div key={log.id}>
                                {t('modified_by')} {log.date} {t('by')} <span className="text-theme font-bold cursor-pointer hover:underline">{log.user}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <aside className="w-64 flex flex-col gap-6">
                    <div className="">
                        <div className="flex items-center border-b-2 border-theme justify-between text-theme font-bold text-[13px] mb-4">
                            <span>{t('sidebar_title')}</span>
                            <Icons.Menu />
                        </div>
                        <nav className="flex flex-col mb-8">
                            <a href="#" className="sidebar-link flex items-center gap-2">
                                <Icons.Globe />
                                <span className="font-bold">{t('system_homepage')}</span>
                            </a>
                            <a href="#" className="sidebar-link">Profile 2023</a>
                            <a href="#" className="sidebar-link">Profile 2024</a>
                            <a href="#" className="sidebar-link">Profile 2025</a>
                            <a href="#" className="sidebar-link">Profile 2026</a>
                        </nav>
                        
                        <div className="flex items-center justify-between text-[11px] text-gray-500 border-t border-gray-100 pt-4">
                            <span className="font-semibold uppercase tracking-wider">{t('switch_lang')}</span>
                            <div className="flex gap-2 text-[14px]">
                                <span onClick={() => setLanguage('fr')} className={`cursor-pointer transition-all ${language === 'fr' ? '' : 'grayscale opacity-60 hover:opacity-100 hover:grayscale-0'}`} title="Français">🇫🇷</span>
                                <span onClick={() => setLanguage('es')} className={`cursor-pointer transition-all ${language === 'es' ? '' : 'grayscale opacity-60 hover:opacity-100 hover:grayscale-0'}`} title="Español">🇪🇸</span>
                                <span onClick={() => setLanguage('en')} className={`cursor-pointer transition-all ${language === 'en' ? '' : 'grayscale opacity-60 hover:opacity-100 hover:grayscale-0'}`} title="English">🇬🇧</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            <footer className="bg-[#f2f2f2] border-t border-gray-200 py-10 px-10 mt-auto">
                <div className="flex flex-col items-center gap-4 max-w-7xl mx-auto">
                    <div className="text-[12px] text-gray-600 text-center">
                        {t('footer_copy')} <a href="#" className="text-theme hover:underline">{t('legal')}</a>
                    </div>
                    
                    <div className="flex gap-3">
                        <div className="footer-icon" title="Home"><Icons.Home /></div>
                        <div className="footer-icon" title="Contact"><Icons.Mail /></div>
                        <div className="footer-icon" title="Help"><Icons.Help /></div>
                        <div className="footer-icon" title="Search"><Icons.Search /></div>
                    </div>

                    <div className="text-[12px] text-gray-700 mt-2">
                        {t('responsible')} <span className="text-theme hover:underline cursor-pointer">User One</span> {t('last_modified')} 12.02.2026 09:15
                    </div>
                </div>
            </footer>

            {editModal && (
                <Modal 
                    title={t(editModal.titleKey)} 
                    isOpen={true} 
                    onClose={() => setEditModal(null)}
                    onSave={handleSave}
                    saveLabel={t('save')}
                    cancelLabel={t('cancel')}
                    maxWidth="600px"
                    language={language}
                >
                    <div className="flex flex-col gap-3">
                        <label className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{t('info_content')}</label>
                        <textarea 
                            className="w-full border border-gray-300 p-4 text-sm focus:border-theme outline-none min-h-[250px] leading-relaxed rounded-[1px]"
                            value={editModal.value}
                            onChange={(e) => setEditModal(prev => prev ? { ...prev, value: e.target.value } : null)}
                            autoFocus
                        />
                    </div>
                </Modal>
            )}

            {overviewEdit && (
              <OverviewEditModal
                isOpen={true}
                onClose={() => setOverviewEdit(null)}
                onSave={handleOverviewSave}
                title={t(overviewEdit.titleKey)}
                field={overviewEdit.field}
                currentValue={String(data[overviewEdit.field as keyof typeof INITIAL_DATA] || '')}
                language={language}
              />
            )}

            <ContactModal 
              isOpen={isContactModalOpen}
              onClose={() => setIsContactModalOpen(false)}
              onSelect={handleContactSelect}
              onAddNew={() => setIsCreateContactOpen(true)}
              language={language}
            />

            <CreateContactModal 
              isOpen={isCreateContactOpen}
              onClose={() => setIsCreateContactOpen(false)}
              onSave={handleCreateContact}
              language={language}
            />
        </div>
    );
};

export default App;
