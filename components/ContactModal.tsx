import React, { useState, useMemo } from 'react';
import { Icons, DUMMY_CONTACTS, Contact, Language, TRANSLATIONS } from '../constants';
import Modal from './Modal';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (contact: Contact) => void;
  onAddNew: () => void;
  language?: Language;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, onSelect, onAddNew, language = 'en' }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [globalSearch, setGlobalSearch] = useState('');
  const [colSearch, setColSearch] = useState({
    name: '',
    initials: '',
    institution: '',
    division: ''
  });

  const t = (key: string) => TRANSLATIONS[language][key] || key;

  const filteredContacts = useMemo(() => {
    return DUMMY_CONTACTS.filter(contact => {
      const matchesGlobal = !globalSearch || 
        Object.values(contact).some(val => String(val).toLowerCase().includes(globalSearch.toLowerCase()));
      
      const matchesName = !colSearch.name || contact.name.toLowerCase().includes(colSearch.name.toLowerCase());
      const matchesInitials = !colSearch.initials || contact.initials.toLowerCase().includes(colSearch.initials.toLowerCase());
      const matchesInstitution = !colSearch.institution || contact.institution.toLowerCase().includes(colSearch.institution.toLowerCase());
      const matchesDivision = !colSearch.division || contact.division.toLowerCase().includes(colSearch.division.toLowerCase());

      return matchesGlobal && matchesName && matchesInitials && matchesInstitution && matchesDivision;
    });
  }, [globalSearch, colSearch]);

  const handleOk = () => {
    const contact = DUMMY_CONTACTS.find(c => c.id === selectedId);
    if (contact) {
      onSelect(contact);
    }
  };

  const subHeader = (
    <div className="bg-[#f5f5f5] px-4 py-2 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <span className="text-[12px] text-gray-700 font-semibold">
          {t('showing')} {filteredContacts.length} {t('of')} {DUMMY_CONTACTS.length} {t('contacts')}
        </span>
        <div className="relative group">
          <input 
            type="text" 
            placeholder={t('search_all')}
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            className="w-[200px] h-[28px] border border-gray-300 pl-2 pr-10 text-[12px] outline-none focus:border-[#dc0018]"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            {globalSearch && (
              <button onClick={() => setGlobalSearch('')} className="text-gray-400 hover:text-[#dc0018]">
                <Icons.Clear />
              </button>
            )}
            <div className="text-gray-400">
              <Icons.Search />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Modal
        title={t('select_contact')}
        isOpen={isOpen}
        onClose={onClose}
        onSave={handleOk}
        saveLabel={t('ok')}
        cancelLabel={t('cancel')}
        subHeader={subHeader}
        language={language}
        footerLeftContent={
            <button 
                onClick={onAddNew}
                className="text-[#dc0018] text-[13px] font-semibold hover:underline"
            >
                {t('add_new_contact')}
            </button>
        }
    >
        <div className="w-full">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border border-gray-200 bg-white">
                <th className="w-[40px] border-r border-gray-200"></th>
                <th className="px-2 py-1.5 border-r border-gray-200">
                  <div className="relative flex items-center h-[32px] border border-gray-300 px-2 bg-white">
                    <input 
                      type="text" 
                      placeholder={t('search_name')}
                      value={colSearch.name}
                      onChange={(e) => setColSearch(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full text-[12px] outline-none placeholder:text-gray-400 pr-10"
                    />
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      {colSearch.name && (
                        <button onClick={() => setColSearch(p => ({...p, name: ''}))} className="text-gray-400 hover:text-[#dc0018]">
                          <Icons.Clear />
                        </button>
                      )}
                      <div className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <Icons.Sort />
                      </div>
                    </div>
                  </div>
                </th>
                <th className="w-[180px] px-2 py-1.5 border-r border-gray-200">
                  <div className="relative flex items-center h-[32px] border border-gray-300 px-2 bg-white">
                    <input 
                      type="text" 
                      placeholder={t('initials')}
                      value={colSearch.initials}
                      onChange={(e) => setColSearch(prev => ({ ...prev, initials: e.target.value }))}
                      className="w-full text-[12px] outline-none placeholder:text-gray-400 pr-10"
                    />
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      {colSearch.initials && (
                        <button onClick={() => setColSearch(p => ({...p, initials: ''}))} className="text-gray-400 hover:text-[#dc0018]">
                          <Icons.Clear />
                        </button>
                      )}
                      <div className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <Icons.Sort />
                      </div>
                    </div>
                  </div>
                </th>
                <th className="w-[240px] px-2 py-1.5 border-r border-gray-200">
                  <div className="relative flex items-center h-[32px] border border-gray-300 px-2 bg-white">
                    <input 
                      type="text" 
                      placeholder={t('institution')}
                      value={colSearch.institution}
                      onChange={(e) => setColSearch(prev => ({ ...prev, institution: e.target.value }))}
                      className="w-full text-[12px] outline-none placeholder:text-gray-400 pr-10"
                    />
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      {colSearch.institution && (
                        <button onClick={() => setColSearch(p => ({...p, institution: ''}))} className="text-gray-400 hover:text-[#dc0018]">
                          <Icons.Clear />
                        </button>
                      )}
                      <div className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <Icons.Sort />
                      </div>
                    </div>
                  </div>
                </th>
                <th className="px-2 py-1.5">
                  <div className="relative flex items-center h-[32px] border border-gray-300 px-2 bg-white">
                    <input 
                      type="text" 
                      placeholder={t('division')}
                      value={colSearch.division}
                      onChange={(e) => setColSearch(prev => ({ ...prev, division: e.target.value }))}
                      className="w-full text-[12px] outline-none placeholder:text-gray-400 pr-10"
                    />
                    <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      {colSearch.division && (
                        <button onClick={() => setColSearch(p => ({...p, division: ''}))} className="text-gray-400 hover:text-[#dc0018]">
                          <Icons.Clear />
                        </button>
                      )}
                      <div className="text-gray-400 hover:text-gray-600 cursor-pointer">
                        <Icons.Sort />
                      </div>
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="border-l border-r border-b border-gray-200">
              {filteredContacts.map((contact) => (
                <tr 
                  key={contact.id} 
                  className={`border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${selectedId === contact.id ? 'bg-red-50/30' : ''}`}
                  onClick={() => setSelectedId(contact.id)}
                >
                  <td className="w-[40px] text-center py-2.5">
                    <div 
                      className={`w-[14px] h-[14px] mx-auto border transition-colors ${selectedId === contact.id ? 'bg-[#dc0018] border-[#dc0018]' : 'bg-white border-gray-300'}`}
                    >
                      {selectedId === contact.id && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" className="w-full h-full p-0.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-[#dc0018] text-[13px] font-normal">{contact.name}</td>
                  <td className="px-3 py-2.5 text-[#333] text-[13px]">{contact.initials}</td>
                  <td className="px-3 py-2.5 text-[#dc0018] text-[13px]">{contact.institution}</td>
                  <td className="px-3 py-2.5 text-[#dc0018] text-[13px]">{contact.division}</td>
                </tr>
              ))}
              {filteredContacts.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 italic">
                    {t('no_results')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
    </Modal>
  );
};

export default ContactModal;
