export default function FAQPage() {
  const faqs = [
    {
      question: "What is the purpose of this website?",
      answer:
        "This website aims to provide useful tools and services to its users with a professional experience.",
    },
    {
      question: "How can I contact support?",
      answer:
        "You can reach our support team through the Contact page or email us at support@example.com.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, we follow modern security standards to protect your data at all times.",
    },
    {
      question: "Where can I report an issue?",
      answer:
        "You can report any issues via our support page or directly email us.",
    },
    // --- ADDED QUESTIONS ---
    {
      question: "Do I need an account to use the services?",
      answer:
        "Some tools are available without an account, but creating one gives you full access and saves your preferences.",
    },
    {
      question: "Is this service free?",
      answer:
        "Yes, many features are free. However, certain premium tools may require a subscription.",
    },
    {
      question: "Can I access the website on mobile devices?",
      answer:
        "Absolutely! The website is fully responsive and works smoothly on mobile, tablet, and desktop.",
    },
    {
      question: "How often is new content added?",
      answer:
        "We regularly update the platform with new tools, improvements, and resources.",
    },
    {
      question: "Can I request a new feature?",
      answer:
        "Yes! You can send us feature requests through the Contact page anytime.",
    },
    {
      question: "What should I do if I forget my password?",
      answer:
        "You can easily reset your password using the 'Forgot Password' option on the login page.",
    },
    {
      question: "Do you share my information with third parties?",
      answer:
        "No, we do not sell or share your personal information with third-party companies.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto py-12 px-6 bg-[#f3f6fb] rounded-2xl border border-[#091d3e]/20 shadow-lg">
      <h1 className="text-4xl font-bold mb-8 text-center text-[#091d3e]">
        Frequently Asked Questions
      </h1>

      <div className="space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-[#091d3e] p-6 rounded-xl bg-white shadow-sm hover:shadow-md hover:bg-[#091d3e]/5 transition"
          >
            <h2 className="text-xl font-semibold text-[#091d3e]">
              {faq.question}
            </h2>
            <p className="text-[#091d3e]/80 mt-3">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href="/contact"
          className="inline-block bg-[#091d3e] text-white px-6 py-3 rounded-xl shadow-md hover:bg-[#0b234a] transition font-medium"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}
