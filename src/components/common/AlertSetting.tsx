import React, { useState } from 'react';
import { X } from 'lucide-react';

const AlertSetting: React.FC = () => {
  const [settings, setSettings] = useState({
    tradeSound: false,
    autoSquareOffAlert: true,
    autoSquareOffAlertSound: false,
    tradeClearAlert: false,
  });
  const [isOpen, setIsOpen] = useState(true); 

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };
if (!isOpen) return null; 
  return (
    <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white  text-black dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] dark:text-white p-6 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Alert Setting</h2>
          <button onClick={() => setIsOpen(false)}>
            <X className="w-6 h-6 dark:text-white text-black" />
          </button>
        </div>

        <div className="space-y-4">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.tradeSound}
              onChange={() => toggleSetting('tradeSound')}
              className="w-5 h-5 text-blue-500"
            />
            <span>Trade Sound</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.autoSquareOffAlert}
              onChange={() => toggleSetting('autoSquareOffAlert')}
              className="w-5 h-5 text-blue-500"
            />
            <span>Auto Square off Alert</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.autoSquareOffAlertSound}
              onChange={() => toggleSetting('autoSquareOffAlertSound')}
              className="w-5 h-5 text-blue-500"
            />
            <span>Auto Square off Alert Sound</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={settings.tradeClearAlert}
              onChange={() => toggleSetting('tradeClearAlert')}
              className="w-5 h-5 text-blue-500"
            />
            <span>Trade Clear Alert</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default AlertSetting;
