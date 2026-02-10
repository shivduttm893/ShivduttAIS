import React from 'react';
import { Icons, Language, TRANSLATIONS } from '../constants';

interface ModalProps {
    title: string;
    isOpen: boolean;
    onClose: () => void;
    onSave?: () => void;
    saveLabel?: string;
    cancelLabel?: string;
    footerLeftContent?: React.ReactNode;
    children: React.ReactNode;
    subHeader?: React.ReactNode;
    maxWidth?: string;
    language?: Language;
}

const Modal: React.FC<ModalProps> = ({ 
    title, 
    isOpen, 
    onClose, 
    onSave, 
    saveLabel, 
    cancelLabel,
    footerLeftContent,
    children,
    subHeader,
    maxWidth = '1100px',
    language = 'en'
}) => {
    if (!isOpen) return null;

    const t = (key: string) => TRANSLATIONS[language][key] || key;

    const effectiveSaveLabel = saveLabel || t('ok');
    const effectiveCancelLabel = cancelLabel || t('cancel');

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4">
            <div 
                className="bg-white shadow-2xl flex flex-col max-w-[95vw] max-h-[90vh] border border-gray-300"
                style={{ width: maxWidth }}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-2.5">
                    <h2 className="text-[#dc0018] text-[18px] font-normal">{title}</h2>
                    <div className="flex items-center gap-3">
                        <button className="text-gray-600 hover:text-black transition-colors">
                            <Icons.Menu />
                        </button>
                        <button onClick={onClose} className="text-gray-600 hover:text-black transition-colors">
                            <Icons.Close />
                        </button>
                    </div>
                </div>

                {/* Sub-Header Section */}
                {subHeader && (
                    <div className="border-t border-b border-gray-200">
                        {subHeader}
                    </div>
                )}

                {/* Body Content */}
                <div className="flex-1 overflow-auto p-4 scrollbar-visible">
                    {children}
                </div>

                {/* Footer */}
                <div className="px-4 py-4 border-t border-gray-100 flex items-center justify-between bg-white">
                    <div className="flex-1">
                        {footerLeftContent}
                    </div>
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={onClose} 
                            className="min-w-[100px] h-[35px] border border-[#dc0018] text-[#dc0018] font-semibold text-[13px] hover:bg-red-50 transition-colors"
                        >
                            {effectiveCancelLabel}
                        </button>
                        {onSave && (
                            <button 
                                onClick={onSave} 
                                className="min-w-[100px] h-[35px] bg-[#dc0018] text-white font-semibold text-[13px] hover:bg-[#b80014] transition-colors"
                            >
                                {effectiveSaveLabel}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Modal;
