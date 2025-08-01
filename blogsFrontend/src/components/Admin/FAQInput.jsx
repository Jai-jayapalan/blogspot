import React from 'react';

const FAQInput = ({ faqs, setFaqs }) => {
  const handleFAQChange = (index, field, value) => {
    const updatedFaqs = [...faqs];
    updatedFaqs[index][field] = value;
    setFaqs(updatedFaqs);
  };

  const addFAQ = () => {
    setFaqs([...faqs, { question: '', answer: '' }]);
  };

  const removeFAQ = (index) => {
    const updatedFaqs = faqs.filter((_, i) => i !== index);
    setFaqs(updatedFaqs);
  };

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">FAQs</h2>
      {faqs.map((faq, index) => (
        <div key={index} className="mb-4 border p-3 rounded">
          <input
            type="text"
            placeholder="Question"
            className="w-full mb-2 p-2 border rounded"
            value={faq.question}
            onChange={(e) => handleFAQChange(index, 'question', e.target.value)}
          />
          <textarea
            placeholder="Answer"
            className="w-full mb-2 p-2 border rounded"
            rows={2}
            value={faq.answer}
            onChange={(e) => handleFAQChange(index, 'answer', e.target.value)}
          />
          <button
            type="button"
            onClick={() => removeFAQ(index)}
            className="text-sm text-red-500 hover:underline"
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={addFAQ}
        className="mt-2 px-3 py-1 bg-green-600 text-white rounded"
      >
        Add FAQ
      </button>
    </div>
  );
};

export default FAQInput;