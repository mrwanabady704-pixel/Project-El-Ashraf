/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppMode, Language, LocationItem } from './types';
import { initialLocations } from './data/initialData';
import { TourApp } from './components/TourApp';
import { CoffeeRoasteryLaunch } from './components/CoffeeRoasteryLaunch';
import { CmsEditorModal } from './components/CmsEditorModal';
import { Compass, Coffee, Sparkles } from 'lucide-react';

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>('tour');
  const [lang, setLang] = useState<Language>('ar'); // Default Arabic as requested for El Ashraf Street
  const [locations, setLocations] = useState<LocationItem[]>(() => {
    try {
      const saved = localStorage.getItem('el_ashraf_locations');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return initialLocations;
  });
  const [showCms, setShowCms] = useState(false);

  const handleSaveCms = (updated: LocationItem[]) => {
    setLocations(updated);
    try {
      localStorage.setItem('el_ashraf_locations', JSON.stringify(updated));
    } catch {}
  };

  const toggleLanguage = () => {
    setLang(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* Global Navigation Bar / Mode Selector */}
      <nav className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-4 py-3 sticky top-0 z-50 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
            <button
              onClick={() => setAppMode('tour')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                appMode === 'tour' 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/50' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>{lang === 'ar' ? 'جولة شارع الأشراف (مروان)' : 'Ashraf St. Tour'}</span>
            </button>

            <button
              onClick={() => setAppMode('coffee')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                appMode === 'coffee' 
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-900/50' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Coffee className="w-4 h-4" />
              <span>{lang === 'ar' ? 'محمصة قهوة الحي' : 'Coffee Roastery'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-white/70 hidden sm:flex">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>{lang === 'ar' ? 'تطبيق جوال تفاعلي بخاصية سائل الزجاج' : 'Liquid Glass UI Mobile Web App'}</span>
        </div>
      </nav>

      {/* Main View Switcher */}
      <div className="flex-1">
        {appMode === 'tour' ? (
          <TourApp 
            locations={locations} 
            lang={lang} 
            onOpenCms={() => setShowCms(true)} 
            onToggleLang={toggleLanguage}
          />
        ) : (
          <CoffeeRoasteryLaunch lang={lang} />
        )}
      </div>

      {/* CMS Editor Modal */}
      {showCms && (
        <CmsEditorModal
          locations={locations}
          onSave={handleSaveCms}
          onClose={() => setShowCms(false)}
          lang={lang}
        />
      )}

    </div>
  );
}
