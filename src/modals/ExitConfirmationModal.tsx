import React from 'react';
import { X } from 'lucide-react';

interface ExitConfirmationModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

const ExitConfirmationModal: React.FC<ExitConfirmationModalProps> = ({ onClose, onConfirm }) => {
  return (
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
    <div className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center px-4">
    <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-white dark:text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black rounded-xl w-full max-w-sm p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-purple-300 hover:text-red-400"
        >
          <X className="w-5 h-5" />
        </button>

        {/* message */}
        <div className="text-center text-lg font-semibold mb-6 dark:text-white">
          Are You Sure You Want To Exit Position?
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-black text-white  dark:bg-white dark:text-black font-semibold px-6 py-2 rounded"
          >
            Yes
          </button>
          <button
            onClick={onClose}
            className="border border-white dark:text-white hover:bg-white hover:text-[#0A0A44] font-semibold px-6 py-2 rounded"
          >
            No
          </button>
        </div>
      </div>
      </div>
    </div>
    </div>
  );
};

export default ExitConfirmationModal;
