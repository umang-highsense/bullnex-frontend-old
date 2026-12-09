import React from 'react';
import { X } from 'lucide-react';

interface RolloverConfirmationModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

const RolloverConfirmationModal: React.FC<RolloverConfirmationModalProps> = ({ onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center px-4">
      <div className="rounded-xl p-[1px] dark:bg-gradient-to-r from-[#6659b0] to-[#b4735b]">
      <div className="bg-white dark:text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] text-black rounded-xl p-6 w-full max-w-md relative shadow-lg">
        
        {/* Close Button */}
        <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-purple-400">
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <h2 className="text-center text-lg font-bold mb-6 dark:text-white">
          Are You Sure You Want To Roll Over?
        </h2>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-black text-white  dark:bg-white dark:text-black font-semibold px-6 py-2 rounded-md transition"
          >
            Yes
          </button>
          <button
            onClick={onClose}
            className="border border-white text-black dark:text-white  hover:bg-[#6C63FF]/10 px-6 py-2 rounded-md transition"
          >
            No
          </button>
        </div>
      </div>
      </div>
    </div>
  );
};

export default RolloverConfirmationModal;
