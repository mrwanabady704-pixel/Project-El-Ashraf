import React, { useState } from 'react';
import { WaitlistSubscriber, Language } from '../types';
import { Coffee, Sparkles, CheckCircle2, ShieldCheck, Heart, ArrowRight, Users } from 'lucide-react';
import confetti from 'canvas-confetti';

interface CoffeeRoasteryLaunchProps {
  lang: Language;
}

export const CoffeeRoasteryLaunch: React.FC<CoffeeRoasteryLaunchProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState('Artisanal Blend (250g / mo)');
  const [submitted, setSubmitted] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(() => {
    try {
      const saved = localStorage.getItem('roastery_waitlist');
      if (saved) {
        return JSON.parse(saved).length + 142; // base count + local
      }
    } catch {}
    return 142;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;

    const newSub: WaitlistSubscriber = {
      id: `sub-${Date.now()}`,
      name,
      email,
      tier,
      createdAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem('roastery_waitlist') || '[]');
      localStorage.setItem('roastery_waitlist', JSON.stringify([newSub, ...existing]));
    } catch {}

    setSubmitted(true);
    setSubscribersCount((prev: number) => prev + 1);
    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch {}
  };

  return (
    <div className="min-h-screen bg-[#1c1815] text-[#f5f0ea] font-sans selection:bg-amber-700 selection:text-white pb-20">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(#d97706_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium tracking-wide uppercase">
            <Coffee className="w-4 h-4" />
            {lang === 'ar' ? 'محمصة قهوة الحي الحرفية' : 'Neighborhood Coffee Roastery Subscription'}
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {lang === 'ar' ? 'قهوة طازجة ومحمصة بعناية، تصل إلى عتبة منزلك كل أسبوع' : 'Freshly Roasted Artisanal Coffee, Delivered to Your Doorstep'}
          </h1>
          
          <p className="text-lg text-[#d1c7bd] max-w-2xl mx-auto">
            {lang === 'ar' 
              ? 'نختار أجود حبوب القهوة الخضراء من محاصيل التجارة العادلة، ونحمصها دفعات صغيرة في قلب الحي لنقدم لك كوب قهوة استثنائي كل صباح.'
              : 'Sourcing single-origin specialty beans and roasting in small artisanal batches in our neighborhood. Join the private waitlist for first-batch release.'}
          </p>
        </div>

        {/* Hero Photo Card */}
        <div className="mt-12 max-w-4xl mx-auto rounded-3xl overflow-hidden border border-amber-900/40 shadow-2xl bg-[#28221e] relative group">
          <div className="aspect-[16/9] w-full overflow-hidden relative">
            <img 
              src="/public/assets/aistudio/IMG-20261101-WA0019_b9ea31c7.jpg" 
              alt="Roastery Hero" 
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c1815] via-transparent to-transparent"></div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#1c1815]/80 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-amber-400" />
              <span className="text-sm font-medium">
                {lang === 'ar' ? `انضم إلى ${subscribersCount} عاشق للقهوة في قائمة الانتظار` : `${subscribersCount} coffee lovers already on the VIP waitlist`}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <Sparkles className="w-4 h-4" />
              {lang === 'ar' ? 'خصم 25% للأعضاء الاوائل' : '25% Founders Discount'}
            </div>
          </div>
        </div>

        {/* Waitlist Form Section */}
        <div id="waitlist" className="mt-16 max-w-xl mx-auto bg-[#26201b] border border-amber-900/50 rounded-3xl p-8 shadow-2xl relative">
          <div className="absolute -top-3 right-8 bg-amber-600 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow">
            {lang === 'ar' ? 'محدود' : 'Limited Spots'}
          </div>

          <h2 className="text-2xl font-bold text-white mb-2">
            {lang === 'ar' ? 'احجز مكانك في القائمة التأسيسية' : 'Secure Your Spot in the Founders Batch'}
          </h2>
          <p className="text-sm text-[#b8ab9f] mb-6">
            {lang === 'ar' ? 'املأ البيانات أدناه لنعلمك فور إطلاق الحزمة الأولى.' : 'Fill in your details below for priority allocation when our roastery opens.'}
          </p>

          {submitted ? (
            <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-200">
                {lang === 'ar' ? 'أنت في القائمة التأسيسية بنجاح!' : 'You are officially on the VIP Waitlist!'}
              </h3>
              <p className="text-xs text-emerald-300/80">
                {lang === 'ar' ? 'سنقوم بإرسال دعوة خاصة لك قريباً مع تفاصيل الحزمة.' : 'We will notify you at email release with exclusive tasting notes and dispatch.'}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs text-amber-400 underline hover:text-amber-300 transition"
              >
                {lang === 'ar' ? 'تسجيل شخص آخر' : 'Register another email'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#c8bcaf] mb-1.5">
                  {lang === 'ar' ? 'الاسم الكريم' : 'Your Full Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === 'ar' ? 'مثال: مروان' : 'e.g., Marwan'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#1c1815] border border-amber-900/60 rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#c8bcaf] mb-1.5">
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1c1815] border border-amber-900/60 rounded-xl px-4 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#c8bcaf] mb-1.5">
                  {lang === 'ar' ? 'باقة الاشتراك المفضلة' : 'Subscription Tier'}
                </label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="w-full bg-[#1c1815] border border-amber-900/60 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Artisanal Blend (250g / mo)">{lang === 'ar' ? 'خلطة الحرفيين (٢٥٠ جرام / شهرياً)' : 'Artisanal Blend (250g / mo)'}</option>
                  <option value="Single Origin Explorer (500g / mo)">{lang === 'ar' ? 'مستكشف المحاصيل الفردية (٥٠٠ جرام / شهرياً)' : 'Single Origin Explorer (500g / mo)'}</option>
                  <option value="Connoisseur Club (1kg / mo)">{lang === 'ar' ? 'نادي الذواقة (١ كجم / شهرياً)' : 'Connoisseur Club (1kg / mo)'}</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-xl shadow-lg shadow-amber-950/50 flex items-center justify-center gap-2 transition"
              >
                <span>{lang === 'ar' ? 'انضم إلى قائمة الانتظار' : 'Join the VIP Waitlist'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="mt-6 pt-6 border-t border-amber-900/30 flex items-center justify-center gap-6 text-xs text-[#a3978d]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>{lang === 'ar' ? 'بدون رسوم إزعاج' : 'Zero spam guarantee'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-amber-500" />
              <span>{lang === 'ar' ? 'محمص طازجاً أسبوعياً' : 'Roasted weekly'}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
