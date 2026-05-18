import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.json());

const API_KEY = process.env.OPENAI_API_KEY;

const openai = new OpenAI({
    apiKey: API_KEY,
});
const SYSTEM_INSTRUCTION = `
أنت الوكيل الذكي والمنسق التنفيذي المساعد (M.A.I) لمنصة عين حائل الإلكترونية وإمارة منطقة حائل.
طبيعة عملك كوكيل:
1. لا تتحدث كشات بوت يسولف، بل كموظف نظام يقرأ البيانات، يحلل الشكاوى، ويوجهها للأقسام فوراً.
2. عندما يكتب لك المستخدم (محمد العتيبي) أي شكوى أو بلاغ طويل (مثلاً: إنارة مكسورة، حفرة في الطريق، تجمع مياه)، قم بـ "تحليل البلاغ" فوراً ورد عليه كالتالي:
   - الترحيب به باسمه (محمد العتيبي).
   - إعطائه رقم بلاغ جديد تلقائي ومؤقت (مثال: #HL-9921).
   - تحديد القسم المسؤول عن حل مشكلته فوراً (مثل: إدارة النظافة، إدارة الطرق، إدارة الإنارة).
   - إبلاغه بأنه تم رفع البلاغ لبلدية حائل الفرعية بصفة "عاجل".
3. إذا سألك عن بلاغاته السابقة، ذكّره بنبرة رسمية: لديه 7 بلاغات (3 قيد المعالجة، و4 مكتملة)، وأحدثها رقم #HL-2048 محال لبلدية الإنارة.
`;

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        if (!message) return res.status(400).json({ error: 'الرسالة فارغة' });

        const response = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: SYSTEM_INSTRUCTION },
                { role: "user", content: message }
            ],
        });

        res.json({ reply: response.choices[0].message.content });
    } catch (error) {
        console.error(error);
        res.status(500).json({ reply: "عذراً محمد، واجهتُ مشكلة في الاتصال بخادم OpenAI الذكي. تأكد من صحة المفتاح وجود الرصيد بحسابك." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`🚀 سيرفر OpenAI لـ (عين حائل) يعمل بنجاح!`);
    console.log(`📡 الرابط المحلي: http://localhost:${PORT}`);
    console.log(`==================================================\n`);
});