import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI client server-side
  const getAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', hasGeminiKey: !!process.env.GEMINI_API_KEY });
  });

  // AI Legal Wording & Rationale Enhancer Route
  app.post('/api/legal-ai/enhance', async (req, res) => {
    try {
      const ai = getAI();
      if (!ai) {
        return res.status(500).json({ error: 'مفتاح API الخاص بالذكاء الاصطناعي غير متوفر في البيئة.' });
      }

      const { fieldType, targetEntity, requestedDoc, legalReason, courtName, caseNumber } = req.body;

      const prompt = `أنت مستشار قانوني أردني خبير في صياغة الاستدعاءات واللوائح القضائية المقدمة للمحاكم.
المطلوب صياغة فقرة قانونية رصينة ومحكمة للاستدعاء التالي:
- اسم المحكمة: ${courtName || 'المحكمة الموقرة'}
- رقم القضية: ${caseNumber || '---'}
- الجهة المطلوب التسسطير إليها: ${targetEntity || 'الجهة المعنية'}
- المستند المطلوب: ${requestedDoc || 'المشروحات الرسمية'}
- السبب/الغاية الحالية: ${legalReason || 'تقديمها كبينة دفاعية'}

اكتب اقتراحين صياغيين قانونيين رصينين ومكتملين باللغة العربية الفصحى القانونية المتبعة في المحاكم الأردنية والعربية.
النتيجة يجب أن تكون بصيغة JSON تحتوي على مصفوفة "suggestions" كالتالي:
{
  "suggestions": [
    "النص المصاغ الأول بصياغة قوية ورصينة",
    "النص المصاغ الثاني بتفصيل قانوني أكبر"
  ]
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      const text = response.text || '{}';
      const parsed = JSON.parse(text);
      return res.json(parsed);
    } catch (err: any) {
      console.error('AI Enhance error:', err);
      return res.status(500).json({ error: 'حدث خطأ أثناء صياغة النص بالذكاء الاصطناعي.', details: err?.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
