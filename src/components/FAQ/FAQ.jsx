import React from "react";

const FAQ = ({ FAQ }) => {
  return (
    <div className="my-10 w-1/2 mx-auto text-center">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-list">
        {FAQ?.map((f, i) => (
          <details key={i} className="faq-item">
            <summary className="faq-question">
              {f.question}
              <span className="toggle-icon">+</span>
            </summary>
            <div className="faq-answer">{f.answer}</div>
          </details>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
