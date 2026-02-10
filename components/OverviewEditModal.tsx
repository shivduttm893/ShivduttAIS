import React, { useState, useMemo } from 'react';
import Modal from './Modal';
import { HISTORICAL_ANNEXES, Language, TRANSLATIONS } from '../constants';

interface OverviewEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (value: string) => void;
  title: string;
  field: string;
  currentValue: string;
  language?: Language;
}

const OverviewEditModal: React.FC<OverviewEditModalProps> = ({ 
  isOpen, 
  onClose, 
  onSave, 
  title, 
  field, 
  currentValue,
  language = 'en'
}) => {
  const [activeYear, setActiveYear] = useState('2024');
  const [editedValue, setEditedValue] = useState(currentValue);

  const t = (key: string) => TRANSLATIONS[language][key] || key;

  const historicalData = HISTORICAL_ANNEXES[field] || {};
  const years = ['2020', '2021', '2022', '2023', '2024'];

  const handleCopy = () => {
    setEditedValue(historicalData[activeYear] || '');
  };

  const wordCount = useMemo(() => {
    return editedValue.trim() ? editedValue.trim().split(/\s+/).length : 0;
  }, [editedValue]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      onSave={() => onSave(editedValue)}
      title={title}
      saveLabel={t('save')}
      cancelLabel={t('cancel')}
      maxWidth="1000px"
      language={language}
    >
      <div className="flex flex-col gap-6 h-full text-[13px]">
        {/* Top Section: Historical Annexes */}
        <div className="flex flex-col gap-3">
          <p className="text-gray-600 text-[12px] leading-relaxed italic">
            {t('hist_annex_desc')}
          </p>

          <div className="flex border-b border-gray-200">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`px-4 py-2 border border-b-0 border-gray-200 transition-colors ${
                  activeYear === year 
                  ? 'bg-white text-[#dc0018] font-semibold -mb-[1px] border-t-gray-300' 
                  : 'bg-gray-50 text-gray-500 hover:text-[#dc0018]'
                }`}
              >
                ANNEX 2 {year}
              </button>
            ))}
          </div>

          <div className="border border-gray-200 p-4 min-h-[120px] max-h-[180px] overflow-y-auto bg-white scrollbar-visible leading-relaxed text-gray-700">
            {historicalData[activeYear] || "No historical data available for this period."}
          </div>

          <div className="flex items-center justify-between">
            <button 
              onClick={handleCopy}
              className="bg-[#dc0018] text-white px-4 h-[35px] font-semibold text-[13px] hover:bg-[#b80014] transition-colors rounded-[2px]"
            >
              {t('copy_to')}
            </button>
            <span className="text-[#dc0018] font-semibold">{wordCount} {t('words')}</span>
          </div>
        </div>

        {/* Bottom Section: Current Year Editor */}
        <div className="flex flex-col gap-2 flex-1">
          <div className="text-[12px] font-semibold text-gray-600 uppercase tracking-tight">
            Annex 2 2025 - {title.split(' - ')[1] || title}
          </div>
          <textarea
            className="w-full border border-gray-300 p-4 focus:border-[#dc0018] outline-none min-h-[250px] leading-relaxed rounded-[1px] scrollbar-visible resize-none text-gray-800"
            value={editedValue}
            onChange={(e) => setEditedValue(e.target.value)}
          />
        </div>
      </div>
    </Modal>
  );
};

export default OverviewEditModal;
