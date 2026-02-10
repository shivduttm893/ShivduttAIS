import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../constants';
import Modal from './Modal';

interface CreateContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  language?: Language;
}

const CreateContactModal: React.FC<CreateContactModalProps> = ({ isOpen, onClose, onSave, language = 'en' }) => {
  const [name, setName] = useState('');

  const t = (key: string) => TRANSLATIONS[language][key] || key;

  return (
    <Modal
        title={t('create_contact')}
        isOpen={isOpen}
        onClose={onClose}
        onSave={() => onSave(name)}
        saveLabel={t('save')}
        cancelLabel={t('cancel')}
        maxWidth="500px"
        language={language}
    >
        <div className="flex flex-col gap-2 py-4">
            <label className="text-[13px] text-gray-700 font-semibold">{t('create_or_select')}</label>
            <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('enter_name_placeholder')}
                className="w-full h-[35px] border border-gray-300 px-3 text-[13px] outline-none focus:border-[#dc0018] rounded-[1px]"
                autoFocus
            />
        </div>
    </Modal>
  );
};

export default CreateContactModal;
