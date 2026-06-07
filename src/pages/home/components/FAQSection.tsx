import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const faqs: FAQItem[] = [
    {
      question: 'SLOWÉL은 향수인가요?',
      answer:
        '아니요. SLOWÉL은 향수보다는 천연 에센셜 오일 기반의 아로마 제품에 가깝습니다. 공간, 손목, 리추얼 루틴 등에 활용할 수 있도록 설계된 제품입니다.',
    },
    {
      question: '피부에 직접 사용해도 되나요?',
      answer:
        '제품의 사용 방식에 따라 다릅니다. 피부 사용이 가능한 제품이라면 반드시 사용법과 희석 비율을 확인해 주세요. 민감성 피부라면 먼저 소량 테스트를 권장합니다.',
    },
    {
      question: '잠들기 전에 사용해도 되나요?',
      answer:
        '잠들기 전 차분한 분위기를 만들고 싶을 때 사용할 수 있습니다. 다만 개인의 향 선호도와 컨디션에 따라 느끼는 정도는 다를 수 있습니다.',
    },
    {
      question: '인공 향료가 들어가 있나요?',
      answer:
        'SLOWÉL은 인공 합성 향료를 배제한 100% 천연 에센셜 오일을 지향합니다. 실제 상세페이지에서는 성분 성적서와 전성분 정보를 함께 표기하는 것이 좋습니다.',
    },
    {
      question: '선물용으로 적합한가요?',
      answer:
        '네. 고급스러운 패키지와 감각적인 브랜드 스토리를 함께 구성하면 20~30대 고객에게 선물용으로도 매력적인 제품이 될 수 있습니다.',
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-background-50">
      <div className="section-container">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-primary-500 text-xs md:text-sm tracking-[0.2em] uppercase mb-3 font-body">
              FAQ
            </p>
            <h2 className="text-2xl md:text-4xl font-heading font-semibold text-foreground-900">
              자주 묻는 질문
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-background-100 rounded-lg overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer hover:bg-background-200/50 transition-colors duration-200"
                >
                  <span className="text-base md:text-base font-medium text-foreground-900 pr-4 font-body">
                    {faq.question}
                  </span>
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <i
                      className={`ri-${
                        openIndex === index ? 'subtract' : 'add'
                      }-line text-foreground-500 transition-transform duration-300`}
                    ></i>
                  </div>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-foreground-500 text-base leading-relaxed font-body">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}