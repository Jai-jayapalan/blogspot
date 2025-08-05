import React from 'react';

const BlogFaqs = ({ faqs, openIndex, toggleAnswer, theme }) => {
  if (!faqs?.length) return null;

  return (
    <div className={`mt-10 mb-8 max-w-3xl mx-auto p-4 sm:p-6 rounded-xl shadow-md faq-container ${theme === 'dark' ? 'dark:border-2 dark:border-gray-700 dark:shadow-md dark:shadow-blue-900' : ''}`}>
      <p className="font-bold mb-5 text-2xl sm:text-3xl text-center tracking-tight">
        Frequently Asked Questions
      </p>
      <div className="flex flex-col gap-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="relative rounded-lg group faq-glow-hover transition-all duration-300"
          >
            <div className="relative rounded-lg overflow-hidden shadow faq-card bg-white dark:bg-gray-800">
              <div
                className="flex justify-between items-center p-4 cursor-pointer transition-colors duration-300 faq-header"
                onClick={() => toggleAnswer(index)}
              >
                <p className="text-sm sm:text-base font-semibold leading-snug faq-question">
                  {faq.question}
                </p>
                <div className="ml-3 w-8 h-8 flex items-center justify-center rounded-full border border-gray-400 dark:border-gray-600 faq-icon">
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
                <div className="px-4 pb-3 pt-0 text-sm leading-relaxed text-gray-700 dark:text-gray-300 faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogFaqs;