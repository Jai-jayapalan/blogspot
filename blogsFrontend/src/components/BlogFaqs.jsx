import React from 'react';

const BlogFaqs = ({ faqs, openIndex, toggleAnswer, theme }) => {
  if (!faqs?.length) return null;

  return (
    <div className={`mt-14 mb-10 max-w-3xl mx-auto p-6 rounded-2xl shadow-md faq-container ${theme}`}>
      <p className="font-bold mb-6 text-3xl text-center tracking-tight">Frequently Asked Questions</p>
      <div className="flex flex-col gap-6">
        {faqs.map((faq, index) => (
          <div key={index} className="relative rounded-xl group faq-glow-hover hover-jump">
            <div className="relative rounded-xl overflow-hidden shadow-md z-10 faq-card">
              <div
                className="flex justify-between items-center p-5 cursor-pointer group transition-colors duration-300 faq-header"
                onClick={() => toggleAnswer(index)}
              >
                <p className="text-base md:text-lg font-semibold transition-all duration-300 faq-question">
                  {faq.question}
                </p>
                <div className="ml-4 w-9 h-9 flex items-center justify-center rounded-full border faq-icon">
                  {openIndex === index ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </div>
              </div>
              {openIndex === index && (
                <div className="px-5 pb-5 pt-1 text-sm fade-in faq-answer">{faq.answer}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogFaqs;