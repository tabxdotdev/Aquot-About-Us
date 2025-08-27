"use client";
import { useState } from "react";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "We provide web development, design, and digital transformation solutions.",
  },
  {
    question: "How long does a project take?",
    answer: "Project timelines vary, but we always ensure timely delivery without compromising quality.",
  },
  {
    question: "Do you work with startups?",
    answer: "Yes! We love working with startups and helping them scale effectively.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-20 px-6 md:px-20">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-12">
        Frequently Asked <span className="text-primary">Questions</span>
      </h2>

      <div className="max-w-3xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-xl shadow-md cursor-pointer"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <h3 className="text-lg font-medium flex justify-between items-center">
              {faq.question}
              <span className="text-primary">{openIndex === index ? "-" : "+"}</span>
            </h3>
            {openIndex === index && (
              <p className="mt-3 text-gray-400">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
