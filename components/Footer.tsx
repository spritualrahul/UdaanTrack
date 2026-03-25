"use client";

import { useStore } from "@/lib/store";
import { useTranslation } from "@/lib/translations";

export default function Footer() {
  const { language } = useStore();
  const t = useTranslation(language);

  return (
    <footer className="bg-text-dark text-white pt-12 pb-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-peacock to-peacock-dark flex items-center justify-center">
                <span className="text-sm">✈️</span>
              </div>
              <span className="font-nunito font-bold text-lg text-white">UdaanTrack</span>
            </div>
            <p className="font-poppins text-sm text-gray-400 mb-2">{t.tagline}</p>
            <p className="font-poppins text-xs text-gray-500">{t.madeIn}</p>
          </div>

          <div>
            <h4 className="font-nunito font-bold text-sm text-gray-300 mb-3 uppercase tracking-wider">{t.quickLinks}</h4>
            <div className="space-y-2">
              {[t.track, t.prices, t.hotels, "About", "Privacy Policy"].map((link) => (
                <a key={link} href="#" className="block font-poppins text-sm text-gray-400 hover:text-peacock transition-colors duration-200">{link}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-nunito font-bold text-sm text-gray-300 mb-3 uppercase tracking-wider">{t.weSupport}</h4>
            <div className="flex flex-wrap gap-3">
              {["Air India", "IndiGo", "SpiceJet", "Vistara", "Akasa", "Go First"].map((a) => (
                <div key={a} className="px-3 py-1 rounded-pill bg-gray-700/50 text-gray-400 font-poppins text-xs">{a}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-5 space-y-2 text-center">
          <p className="font-poppins text-xs text-gray-500">{t.copyright}</p>
          <p className="font-poppins text-[10px] text-gray-600">{t.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
