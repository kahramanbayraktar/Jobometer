
"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

// Basit ikonlar (lucide-react paketi yüklendiğinde çalışacak)
import { AlertCircle, ArrowRight, Check, Sparkles, X } from "lucide-react";

// Tip tanımlamaları
interface AnalysisResult {
  score: number;
  matchReason: string;
  missingSkills: string[];
  positivePoints: string[];
  recommendations: string[];
}

export default function Home() {
  const [cvText, setCvText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!cvText.trim() || !jobDescription.trim()) {
      setError("Lütfen hem CV metnini hem de iş ilanını giriniz.");
      return;
    }
    
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cv: cvText, job: jobDescription }),
      });

      if (!response.ok) {
        throw new Error("Analiz sırasında bir hata oluştu.");
      }

      // Stream okuma işlemi (basit JSON parse şimdilik)
      const data = await response.json();
      setResult(data);

    } catch (err) {
      setError("Bağlantı hatası veya API yanıt vermedi.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-100 p-6 md:p-12 max-w-5xl mx-auto">
      
      {/* HEADER */}
      <header className="mb-12 border-b border-gray-100 pb-6">
        <h1 className="text-3xl font-light tracking-tight text-gray-900 mb-2">
          Jobometer
        </h1>
        <p className="text-gray-500 text-sm">
          CV'niz ile başvurduğunuz ilanın uyumunu yapay zeka ile ölçün.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* SOL KOLON: GİRİŞLER */}
        <div className="space-y-8">
          
          {/* CV ALANI */}
          <div className="group">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-black transition-colors">
              sizin CV'niz
            </label>
            <textarea
              className="w-full h-64 p-4 text-sm bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-gray-200 focus:ring-0 transition-all resize-none placeholder:text-gray-300"
              placeholder="CV metnini buraya yapıştırın..."
              value={cvText}
              onChange={(e) => setCvText(e.target.value)}
            />
          </div>

          {/* İŞ İLANI ALANI */}
          <div className="group">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-black transition-colors">
              İş İlanı Metni
            </label>
            <textarea
              className="w-full h-64 p-4 text-sm bg-gray-50 border border-transparent rounded-xl focus:bg-white focus:border-gray-200 focus:ring-0 transition-all resize-none placeholder:text-gray-300"
              placeholder="İş ilanı detaylarını buraya yapıştırın..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
          </div>

          {/* HATA */}
          {error && (
            <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 p-3 rounded-lg">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* BUTON */}
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className={cn(
              "w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2",
              loading
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-black text-white hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5"
            )}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                Analiz Ediliyor...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analizi Başlat
              </>
            )}
          </button>

        </div>

        {/* SAĞ KOLON: SONUÇLAR */}
        <div className="relative">
          
          {/* BOŞ STATE */}
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 border-2 border-dashed border-gray-100 rounded-2xl p-8">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <ArrowRight className="w-6 h-6 text-gray-200" />
              </div>
              <p>Sonuçları görmek için<br/>analizi başlatın.</p>
            </div>
          )}

          {/* YÜKLENİYOR STATE (SKELETON) */}
          {loading && !result && (
            <div className="space-y-6 animate-pulse">
              <div className="h-32 bg-gray-100 rounded-2xl w-full" />
              <div className="h-8 bg-gray-100 rounded w-1/3" />
              <div className="space-y-2">
                <div className="h-4 bg-gray-100 rounded w-full" />
                <div className="h-4 bg-gray-100 rounded w-full" />
                <div className="h-4 bg-gray-100 rounded w-3/4" />
              </div>
            </div>
          )}

          {/* SONUÇ GÖSTERİMİ */}
          {result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* SKOR KARTI */}
              <div className="bg-gray-50 p-8 rounded-3xl flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mb-1">Uyum Skoru</p>
                  <h2 className="text-5xl font-bold tracking-tighter text-gray-900">%{result.score}</h2>
                </div>
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl" 
                  style={{
                    backgroundColor: result.score > 70 ? '#dcfce7' : result.score > 50 ? '#fef9c3' : '#fee2e2',
                    color: result.score > 70 ? '#166534' : result.score > 50 ? '#854d0e' : '#991b1b'
                  }}>
                  {result.score > 70 ? '😎' : result.score > 50 ? '😐' : '😟'}
                </div>
              </div>

              {/* ÖZET */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Genel Değerlendirme</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{result.matchReason}</p>
              </div>

              {/* LISTELER - GRID */}
              <div className="grid grid-cols-1 gap-6">
                
                {/* OLUMLU YÖNLER */}
                <div className="bg-green-50/50 p-6 rounded-2xl border border-green-100">
                  <h4 className="flex items-center gap-2 text-green-700 font-semibold mb-4 text-sm uppercase tracking-wider">
                    <Check className="w-4 h-4" />
                    Artı Yönler
                  </h4>
                  <ul className="space-y-3">
                    {result.positivePoints.map((point, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* EKSİK YÖNLER */}
                <div className="bg-red-50/50 p-6 rounded-2xl border border-red-100">
                  <h4 className="flex items-center gap-2 text-red-700 font-semibold mb-4 text-sm uppercase tracking-wider">
                    <X className="w-4 h-4" />
                    Eksik / Geliştirilmeli
                  </h4>
                  <ul className="space-y-3">
                    {result.missingSkills.map((point, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ÖNERİLER */}
                <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                  <h4 className="flex items-center gap-2 text-blue-700 font-semibold mb-4 text-sm uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    Öneriler
                  </h4>
                  <ul className="space-y-3">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                         <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          )}

        </div>
      </div>
    </main>
  );
}
