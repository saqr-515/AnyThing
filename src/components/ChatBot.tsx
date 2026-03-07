///<reference types="react-scripts" />
import React, { useState, useRef, useEffect } from 'react';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  // 1. تهيئة الحالة من sessionStorage إذا وجدت، أو استخدام الرسالة الترحيبية
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>(() => {
    const saved = sessionStorage.getItem('chat_history');
    return saved ? JSON.parse(saved) : [{ text: "مرحباً بك في  SAQR World! كيف يمكنني مساعدتك اليوم؟", isUser: false }];
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // التمرير التلقائي لأسفل عند إضافة رسالة جديدة
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isLoading]);

  // 2. حفظ الرسائل في sessionStorage عند كل تحديث
  useEffect(() => {
    sessionStorage.setItem('chat_history', JSON.stringify(messages));
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // إضافة رسالة المستخدم
    const userMessage = { text: input, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    const userInput = input;
    setInput('');
    setIsLoading(true);

    try {
      // ملاحظة: تم وضع المفتاح مباشرة هنا لتسهيل التشغيل.
      // الممارسة الأفضل هي وضعه في ملف .env لحماية المفتاح.
      const API_KEY = "AIzaSyAcj2_sr5cZQQIEUpyqlADDGMC5aHJBFms";
      // 3. إضافة System Prompt لتوجيه البوت
      const systemPrompt = "أنت مساعد ذكي لموقع SAQR World، وظيفتك الإجابة على أسئلة المستخدمين حول البرمجة والتقنية بلهجة عربية ودودة ومختصرة.";
      const fullPrompt = `${systemPrompt}\n\nسؤال المستخدم: ${userInput}`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: fullPrompt }] }] }),
      });

      const data = await response.json();

      // التحقق من وجود أخطاء من طرف API جوجل
      if (data.error) {
        throw new Error(data.error.message || "حدث خطأ غير متوقع من المصدر");
      }

      // 4. التحقق من وجود نص في الرد، أو وجود سبب للحظر
      const botText = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!botText) {
        if (data.promptFeedback?.blockReason) {
          // إذا تم حظر الرد لأسباب تتعلق بالسلامة
          throw new Error(`تم حظر الرد بسبب سياسات السلامة: ${data.promptFeedback.blockReason}`);
        }
        // إذا لم يكن هناك رد ولا سبب واضح للحظر
        throw new Error("لم يتم استلام رد صالح من النموذج، قد يكون الرد فارغاً.");
      }

      const botResponse = { 
        text: botText, 
        isUser: false 
      };
      setMessages((prev) => [...prev, botResponse]);
    } catch (error: any) {
      console.error("Gemini API Error:", error); // مهم: افتح الكونسول (F12) لرؤية تفاصيل الخطأ

      // 5. تحسين رسائل الخطأ لتكون أكثر تحديداً
      let errorMessage = "عذراً، حدث خطأ في الاتصال.";
      if (error.message) {
        if (error.message.toLowerCase().includes("api key not valid")) errorMessage = "عذراً، مفتاح API المستخدم غير صالح أو انتهت صلاحيته.";
        else if (error.message.includes("429")) errorMessage = "لقد تجاوزت عدد الطلبات المسموح بها، حاول لاحقاً.";
        else if (error.message.includes("blockReason")) errorMessage = "تم حظر الرد لأنه قد يخالف سياسات المحتوى.";
        else if (error.message.includes("Failed to fetch")) errorMessage = "فشل الاتصال بالخادم. تحقق من اتصالك بالإنترنت.";
      }
      setMessages((prev) => [...prev, { text: errorMessage, isUser: false }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* نافذة المحادثة */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100 mb-4 transition-all duration-300 animate-fade-in-up">
          
          {/* رأس المحادثة */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-4 flex justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <i className="fa-solid fa-robot text-lg"></i>
              </div>
              <div>
                <h3 className="font-bold text-sm">المساعد الذكي</h3>
                <span className="text-xs text-blue-100 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full inline-block"></span> متصل الآن
                </span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-2 transition-all"
            >
              <i className="fa-solid fa-times"></i>
            </button>
          </div>

          {/* منطقة الرسائل */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4 scrollbar-thin scrollbar-thumb-gray-300">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 text-sm shadow-sm ${
                  msg.isUser 
                    ? 'bg-blue-600 text-white rounded-2xl rounded-br-none' 
                    : 'bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 border border-gray-200 rounded-2xl rounded-bl-none p-4 shadow-sm flex gap-1 items-center">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* منطقة الإدخال */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 border border-gray-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="اكتب رسالتك هنا..."
                className="flex-1 bg-transparent border-none outline-none text-sm text-gray-700 placeholder-gray-400"
              />
              <button 
                onClick={handleSend} 
                disabled={!input.trim() || isLoading}
                className={`text-blue-600 hover:text-blue-700 p-1 transition-colors ${!input.trim() || isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* زر الفتح والإغلاق */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 hover:shadow-blue-500/30 transition-all duration-300 flex items-center justify-center group transform hover:scale-105"
        >
          <i className="fa-solid fa-robot text-2xl group-hover:rotate-12 transition-transform"></i>
        </button>
      )}
    </div>
  );
};

export default ChatBot;