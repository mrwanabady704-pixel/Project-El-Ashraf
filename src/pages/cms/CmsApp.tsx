import React, { useState } from 'react';
import { Language, LocationItem } from '../../types';
import { initialLocations } from '../../data/initialData';
import { CmsEditorModal } from '../../components/CmsEditorModal';
import { Settings, Compass, Award, Plus, Trash2, Save, Download, Upload, CheckCircle } from 'lucide-react';

export function CmsApp() {
  const [lang, setLang] = useState<Language>('ar');
  const [locations, setLocations] = useState<LocationItem[]>(() => {
    try {
      const saved = localStorage.getItem('el_ashraf_locations');
      if (saved) return JSON.parse(saved);
    } catch {}
    return initialLocations;
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (updated: LocationItem[]) => {
    setLocations(updated);
    try {
      localStorage.setItem('el_ashraf_locations', JSON.stringify(updated));
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch {}
  };

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(locations, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "el_ashraf_tour_data.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col">
      
      {/* Navigation Header */}
      <nav className="bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-4 py-3 sticky top-0 z-50 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
            <a
              href="/index.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white/70 hover:text-white transition"
            >
              <Compass className="w-4 h-4" />
              <span>{lang === 'ar' ? 'خريطة الجولة' : 'Map Explorer'}</span>
            </a>
            <a
              href="/quiz.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-white/70 hover:text-white transition"
            >
              <Award className="w-4 h-4" />
              <span>{lang === 'ar' ? 'تحدي الكويز' : 'Quiz Hub'}</span>
            </a>
            <a
              href="/cms.html"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-md shadow-emerald-900/50"
            >
              <Settings className="w-4 h-4" />
              <span>{lang === 'ar' ? 'محرر البيانات' : 'CMS Editor'}</span>
            </a>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 animate-pulse">
              <CheckCircle className="w-4 h-4" />
              {lang === 'ar' ? 'تم الحفظ بنجاح' : 'Saved Successfully'}
            </span>
          )}
          <button
            onClick={exportData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تصدير البيانات' : 'Export JSON'}</span>
          </button>
          <button
            onClick={() => setLang(prev => prev === 'ar' ? 'en' : 'ar')}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold transition"
          >
            {lang === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8 flex-1 space-y-6 w-full" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="backdrop-blur-2xl bg-slate-900/60 border border-white/15 rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                {lang === 'ar' ? 'محرر ومسؤول بيانات جولة شارع الأشراف (CMS)' : 'El Ashraf Street Tour CMS Management'}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                {lang === 'ar' ? 'قم بإضافة، تعديل أو حذف المعالم، النصوص، الصور، والأسئلة بكل سهولة' : 'Fully editable management dashboard for landmarks, descriptions, photos, and quizzes'}
              </p>
            </div>
          </div>
        </div>

        {/* Embedded CMS Editor View */}
        <div className="bg-slate-900/80 border border-white/15 rounded-3xl overflow-hidden shadow-2xl p-6">
          <CmsEditorModal
            locations={locations}
            onSave={handleSave}
            onClose={() => {}}
            lang={lang}
          />
        </div>
      </main>

    </div>
  );
}
