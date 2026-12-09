import React from "react";

interface Props {
  onClose: () => void;
}

const ChangePasswordModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white p-6 shadow-lg relative">
        <button
          className="absolute top-4 right-4 text-2xl font-bold text-black dark:text-white"
          onClick={onClose}
        >
          ×
        </button>

        <h2 className="text-center text-xl font-bold mb-6 dark:text-white text-gray-900">
          Change Password
        </h2>

        <form className="space-y-4">
          <div>
            <label className="block mb-1 dark:text-white">Current Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-3 rounded-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] border-b border-gray-400 dark:border-gray-600 dark:text-white placeholder-gray-500 dark:placeholder-[#8C85D0] outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block mb-1 dark:text-white">New Password</label>
            <input
              type="password"
              placeholder="New Password"
              className="w-full px-4 py-3 rounded-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] border-b border-gray-400 dark:border-gray-600 dark:text-white placeholder-gray-500 dark:placeholder-[#8C85D0] outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block mb-1 dark:text-white">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-3 rounded-md bg-white text-black dark:bg-[linear-gradient(to_right,_rgb(10,10,10),_rgb(14,14,15),_rgba(5,5,5,0.86))] border-b border-gray-400 dark:border-gray-600 dark:text-white placeholder-gray-500 dark:placeholder-[#8C85D0] outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b] text-white rounded-md font-semibold "
            >
              Save
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-black dark:border-white rounded-md font-semibold text-black dark:text-white hover:bg-gray-200 dark:hover:bg-white dark:hover:text-[#0A0A3F]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
