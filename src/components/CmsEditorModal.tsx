import React, { useState } from 'react';
import { LocationItem, QuizQuestion, Language } from '../types';
import { ASSETS } from '../data/assetManifest';
import { X, Plus, Trash2, Save, Edit3, Image, Volume2, HelpCircle } from 'lucide-react';

interface CmsEditorModalProps {
  locations: LocationItem[];
  onSave: (updatedLocations: LocationItem[]) => void;
  onClose: () => void;
  lang: Language;
}

export const CmsEditorModal: React.FC<CmsEditorModalProps> = ({
  locations,
  onSave,
  onClose,
  lang
}) => {
  const [items, setItems] = useState<LocationItem[]>(JSON.parse(JSON.stringify(locations)));
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'info' | 'quizzes'>('info');

  const current = items[selectedIndex];

  const handleFieldChange = (field: keyof LocationItem, value: any) => {
    const updated = [...items];
    updated[selectedIndex] = { ...updated[selectedIndex], [field]: value };
    setItems(updated);
  };

  const handleQuizChange = (quizIndex: number, field: keyof QuizQuestion, value: any) => {
    const updated = [...items];
    const quizzes = [...updated[selectedIndex].quizzes];
    quizzes[quizIndex] = { ...quizzes[quizIndex], [field]: value };
    updated[selectedIndex] = { ...updated[selectedIndex], quizzes };
    setItems(updated);
  };

  const addQuiz = () => {
    const updated = [...items];
    const newQuiz: QuizQuestion = {
      id: `q-new-${Date.now()}`,
      questionEn: 'New Question English',
      questionAr: 'سؤال جديد بالعربية',
      optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
      optionsAr: ['الخيار أ', 'الخيار ب', 'الخيار ج', 'الخيار د'],
      correctIndex: 0,
      explanationEn: 'Explanation in English',
      explanationAr: 'شرح الإجابة بالعربية'
    };
    updated[selectedIndex].quizzes.push(newQuiz);
    setItems(updated);
  };

  const deleteQuiz = (quizIndex: number) => {
    const updated = [...items];
    updated[selectedIndex].quizzes.splice(quizIndex, 1);
    setItems(updated);
  };

  const addLocation = () => {
    const newLoc: LocationItem = {
      id: `loc-${Date.now()}`,
      order: items.length + 1,
      titleEn: `${items.length + 1}. New Landmark`,
      titleAr: `${items.length + 1}. معلم جديد`,
      subtitleEn: 'Subtitle English',
      subtitleAr: 'العنوان الفرعي بالعربية',
      descriptionEn: 'Description in English...',
      descriptionAr: 'الوصف بالعربية...',
      imageUrl: ASSETS.images.loc1,
      coordinates: { x: 50, y: 50 },
      quizzes: []
    };
    setItems([...items, newLoc]);
    setSelectedIndex(items.length);
  };

  const deleteLocation = (index: number) => {
    if (items.length <= 1) {
      alert(lang === 'ar' ? 'يجب أن يتبقى موقع واحد على الأقل' : 'Must keep at least one location');
      return;
    }
    const updated = items.filter((_, i) => i !== index);
    // re-order
    updated.forEach((loc, idx) => loc.order = idx + 1);
    setItems(updated);
    setSelectedIndex(Math.max(0, index - 1));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-slate-900/90 border border-white/20 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl text-white overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <Edit3 className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-bold">
              {lang === 'ar' ? 'محرر بيانات جولة شارع الأشراف (CMS)' : 'El Ashraf Street Tour CMS Editor'}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body Layout */}
        <div className="flex flex-1 overflow-hidden">
          
          {/* Sidebar list */}
          <div className="w-1/3 border-r border-white/10 flex flex-col bg-black/20">
            <div className="p-3 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-white/80">
                {lang === 'ar' ? `المواقع (${items.length})` : `Landmarks (${items.length})`}
              </span>
              <button
                onClick={addLocation}
                className="flex items-center gap-1 text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg transition"
              >
                <Plus className="w-4 h-4" /> {lang === 'ar' ? 'إضافة' : 'Add'}
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {items.map((loc, idx) => (
                <button
                  key={loc.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition flex items-center justify-between ${
                    selectedIndex === idx ? 'bg-emerald-600/30 border border-emerald-500/50 text-white font-medium' : 'hover:bg-white/5 text-white/70'
                  }`}
                >
                  <span className="truncate">{lang === 'ar' ? loc.titleAr : loc.titleEn}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-white/10 text-white/60">#{loc.order}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Edit Form */}
          <div className="flex-1 flex flex-col overflow-hidden bg-white/5">
            {current ? (
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Tabs */}
                <div className="flex gap-2 border-b border-white/10 pb-4">
                  <button
                    onClick={() => setActiveTab('info')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                      activeTab === 'info' ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {lang === 'ar' ? 'معلومات المعلم والصور' : 'Landmark & Media Info'}
                  </button>
                  <button
                    onClick={() => setActiveTab('quizzes')}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                      activeTab === 'quizzes' ? 'bg-emerald-600 text-white' : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {lang === 'ar' ? `أسئلة الكويز (${current.quizzes.length})` : `Quiz Questions (${current.quizzes.length})`}
                  </button>
                  <div className="ml-auto">
                    <button
                      onClick={() => deleteLocation(selectedIndex)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-xl transition flex items-center gap-1 text-xs"
                    >
                      <Trash2 className="w-4 h-4" /> {lang === 'ar' ? 'حذف الموقع' : 'Delete Location'}
                    </button>
                  </div>
                </div>

                {activeTab === 'info' ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Title (English)</label>
                        <input
                          type="text"
                          value={current.titleEn}
                          onChange={(e) => handleFieldChange('titleEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">العنوان (بالعربية)</label>
                        <input
                          type="text"
                          value={current.titleAr}
                          onChange={(e) => handleFieldChange('titleAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Subtitle (English)</label>
                        <input
                          type="text"
                          value={current.subtitleEn}
                          onChange={(e) => handleFieldChange('subtitleEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">العنوان الفرعي (بالعربية)</label>
                        <input
                          type="text"
                          value={current.subtitleAr}
                          onChange={(e) => handleFieldChange('subtitleAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Era & Date (English)</label>
                        <input
                          type="text"
                          value={current.eraEn || ''}
                          onChange={(e) => handleFieldChange('eraEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">العصر والتاريخ (بالعربية)</label>
                        <input
                          type="text"
                          value={current.eraAr || ''}
                          onChange={(e) => handleFieldChange('eraAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Patron / Builder (English)</label>
                        <input
                          type="text"
                          value={current.patronEn || ''}
                          onChange={(e) => handleFieldChange('patronEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">المنشئ والتأسيس (بالعربية)</label>
                        <input
                          type="text"
                          value={current.patronAr || ''}
                          onChange={(e) => handleFieldChange('patronAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Architecture (English)</label>
                        <input
                          type="text"
                          value={current.architectureEn || ''}
                          onChange={(e) => handleFieldChange('architectureEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">السمات المعمارية (بالعربية)</label>
                        <input
                          type="text"
                          value={current.architectureAr || ''}
                          onChange={(e) => handleFieldChange('architectureAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Description (English)</label>
                        <textarea
                          rows={4}
                          value={current.descriptionEn}
                          onChange={(e) => handleFieldChange('descriptionEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">الوصف (بالعربية)</label>
                        <textarea
                          rows={4}
                          value={current.descriptionAr}
                          onChange={(e) => handleFieldChange('descriptionAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">Voice Tour Script (English)</label>
                        <textarea
                          rows={3}
                          value={current.voiceScriptEn || ''}
                          onChange={(e) => handleFieldChange('voiceScriptEn', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-white/70 mb-1">نص المرشد الصوتي (بالعربية)</label>
                        <textarea
                          rows={3}
                          value={current.voiceScriptAr || ''}
                          onChange={(e) => handleFieldChange('voiceScriptAr', e.target.value)}
                          className="w-full bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 text-right"
                          dir="rtl"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white/70 mb-1">Image URL / Asset Path</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={current.imageUrl}
                          onChange={(e) => handleFieldChange('imageUrl', e.target.value)}
                          className="flex-1 bg-black/40 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                        />
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/20 flex-shrink-0 bg-black">
                          <img src={current.imageUrl} alt="preview" className="w-full h-full object-cover" onError={(e)=>{(e.target as HTMLImageElement).src=ASSETS.images.loc1}} />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-white/80">
                        {lang === 'ar' ? 'الأسئلة الثلاثة للموقع (MCQ)' : '3 MCQ Quizzes for this Landmark'}
                      </h3>
                      <button
                        onClick={addQuiz}
                        className="flex items-center gap-1 text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg transition"
                      >
                        <Plus className="w-4 h-4" /> {lang === 'ar' ? 'إضافة سؤال' : 'Add Question'}
                      </button>
                    </div>

                    {current.quizzes.length === 0 ? (
                      <p className="text-sm text-white/50 text-center py-8">
                        {lang === 'ar' ? 'لا توجد أسئلة بعد لهذا الموقع.' : 'No quiz questions for this location yet.'}
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {current.quizzes.map((q, qIdx) => (
                          <div key={q.id} className="bg-black/30 border border-white/10 rounded-2xl p-4 space-y-3 relative">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-emerald-400">
                                {lang === 'ar' ? `السؤال رقم ${qIdx + 1}` : `Question #${qIdx + 1}`}
                              </span>
                              <button
                                onClick={() => deleteQuiz(qIdx)}
                                className="text-red-400 hover:text-red-300 p-1 rounded transition"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <input
                                type="text"
                                placeholder="Question (English)"
                                value={q.questionEn}
                                onChange={(e) => handleQuizChange(qIdx, 'questionEn', e.target.value)}
                                className="bg-black/40 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white"
                              />
                              <input
                                type="text"
                                placeholder="السؤال (بالعربية)"
                                value={q.questionAr}
                                onChange={(e) => handleQuizChange(qIdx, 'questionAr', e.target.value)}
                                className="bg-black/40 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white text-right"
                                dir="rtl"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="space-y-2">
                                <span className="text-[10px] text-white/60">Options (English) - Correct index: {q.correctIndex}</span>
                                {q.optionsEn.map((opt, optIdx) => (
                                  <div key={optIdx} className="flex gap-2 items-center">
                                    <input
                                      type="radio"
                                      name={`correct-${q.id}`}
                                      checked={q.correctIndex === optIdx}
                                      onChange={() => handleQuizChange(qIdx, 'correctIndex', optIdx)}
                                    />
                                    <input
                                      type="text"
                                      value={opt}
                                      onChange={(e) => {
                                        const newOpts = [...q.optionsEn];
                                        newOpts[optIdx] = e.target.value;
                                        handleQuizChange(qIdx, 'optionsEn', newOpts);
                                      }}
                                      className="flex-1 bg-black/40 border border-white/20 rounded-lg px-2 py-1 text-xs text-white"
                                    />
                                  </div>
                                ))}
                              </div>

                              <div className="space-y-2" dir="rtl">
                                <span className="text-[10px] text-white/60">الخيارات (بالعربية)</span>
                                {q.optionsAr.map((opt, optIdx) => (
                                  <div key={optIdx} className="flex gap-2 items-center justify-end">
                                    <input
                                      type="text"
                                      value={opt}
                                      onChange={(e) => {
                                        const newOpts = [...q.optionsAr];
                                        newOpts[optIdx] = e.target.value;
                                        handleQuizChange(qIdx, 'optionsAr', newOpts);
                                      }}
                                      className="flex-1 bg-black/40 border border-white/20 rounded-lg px-2 py-1 text-xs text-white text-right"
                                    />
                                    <input
                                      type="radio"
                                      name={`correct-ar-${q.id}`}
                                      checked={q.correctIndex === optIdx}
                                      onChange={() => handleQuizChange(qIdx, 'correctIndex', optIdx)}
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </div>
            ) : null}

            {/* Footer Save */}
            <div className="p-4 border-t border-white/10 bg-black/30 flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 text-sm font-medium transition"
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  onSave(items);
                  onClose();
                }}
                className="flex items-center gap-2 px-6 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg shadow-emerald-900/50 transition"
              >
                <Save className="w-4 h-4" /> {lang === 'ar' ? 'حفظ التغييرات' : 'Save All Changes'}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
