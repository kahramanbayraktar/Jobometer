
import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";

// Şema: AI'dan kesinlikle bu formatta cevap istiyoruz.
const AnalysisSchema = z.object({
  score: z.number().describe("0 ile 100 arasında bir uygunluk puanı. 100 tam uyum."),
  matchReason: z.string().describe("Adayın bu pozisyona neden uygun olduğu veya olmadığına dair kısa, profesyonel özet."),
  missingSkills: z.array(z.string()).describe("İlanda istenen ama CV'de açıkça görülmeyen veya zayıf kalan yetenekler/deneyimler."),
  positivePoints: z.array(z.string()).describe("Adayın ilana tam uyan güçlü yönleri."),
  recommendations: z.array(z.string()).describe("Adayın şansını artırmak için yapması gerekenler (örn: 'X teknolojisini öğren', 'Y projesini öne çıkar')."),
});

export const maxDuration = 60; // Vercel için 60 saniye limit

export async function POST(req: Request) {
  try {
    const { cv, job } = await req.json();

    if (!cv || !job) {
      return new Response("CV ve İş İlanı gereklidir.", { status: 400 });
    }

    const { object } = await generateObject({
      model: google("gemini-2.5-pro"),
      schema: AnalysisSchema,
      prompt: `
        Sen uzman bir Kıdemli Teknik İşe Alım Yöneticisisin (Senior Technical Recruiter).
        
        GÖREVİN:
        Aşağıdaki CV'yi verilen İş İlanı ile karşılaştırarak çok detaylı ve objektif bir analiz yapman.
        Duygusal olma, sadece gerçeklere odaklan. Eğer aday yetersizse dürüstçe söyle.

        ---
        İŞ İLANI:
        ${job}
        
        ---
        ADAYIN CV'Sİ:
        ${cv}
        ---

        YÖNERGELER:
        1. Skorlama yaparken cömert olma. %100 her şeyiyle uyan adaydır.
        2. "Missing Skills" kısmında, ilanda olup CV'de olmayan kritik teknikleri (Library, Tool, Yıl Deneyimi) özellikle belirt.
        3. Türkçe yanıt ver.
      `,
    });

    return Response.json(object);

  } catch (error) {
    console.error("AI Hatası:", error);
    return new Response("Analiz sırasında bir hata oluştu: " + (error as Error).message, { status: 500 });
  }
}
