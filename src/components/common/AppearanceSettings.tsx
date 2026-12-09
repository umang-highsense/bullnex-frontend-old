import React, { useState } from "react";

type AppearanceSetting = {
  id: number;
  label: string;
  description: string;
  color: string;
};

const initialSettings: AppearanceSetting[] = [
  { id: 1, label: "Theme Setting", description: "Change how your dashboard looks and feels", color: "#5B58EF" },
  { id: 2, label: "Buttons", description: "Change how your dashboard looks and feels", color: "#5B58EF" },
  { id: 3, label: "Text Color", description: "Change how your dashboard looks and feels", color: "#FFFFFF" },
  { id: 4, label: "Heading", description: "Change how your dashboard looks and feels", color: "#5B58EF" },
];

const AppearanceSettings: React.FC = () => {
  const [settings, setSettings] = useState<AppearanceSetting[]>(initialSettings);

  const handleColorChange = (id: number, color: string) => {
    setSettings(prev =>
      prev.map(setting =>
        setting.id === id ? { ...setting, color } : setting
      )
    );
  };

  return (
    <div className="bg-white dark:bg-[linear-gradient(to_bottom_right,_#0d0d0d,_#1c1c1c)] border border-gray-300 dark:border-[#2d2d2d] rounded-lg p-6 shadow text-black dark:text-white">
      <h2 className="font-semibold text-lg mb-1">Appearance</h2>
      <p className="text-sm mb-4 text-gray-700 dark:text-gray-300">
        Change how your dashboard looks and feels
      </p>
      <div className="divide-y divide-gray-300 dark:divide-gray-600">
        {settings.map(setting => (
          <div key={setting.id} className="py-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div>
                <h3 className="font-medium">{setting.label}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{setting.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={setting.color}
                  onChange={(e) => handleColorChange(setting.id, e.target.value)}
                  className="w-10 h-10 rounded shadow"
                />
                <input
                  type="text"
                  value={setting.color}
                  onChange={(e) => handleColorChange(setting.id, e.target.value)}
                  className="w-24 px-2 py-1 rounded shadow text-black dark:text-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AppearanceSettings;
