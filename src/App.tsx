/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language, LocationItem } from './types';
import { initialLocations } from './data/initialData';
import { TourApp } from './components/TourApp';
import { CmsEditorModal } from './components/CmsEditorModal';

export default function App() {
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
      
      <TourApp 
        locations={locations} 
        lang={lang} 
        onOpenCms={() => setShowCms(true)} 
        onToggleLang={toggleLanguage}
      />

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
