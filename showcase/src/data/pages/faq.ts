/** Dados da página `pages-faq`. */

export type FaqEntry = {
  id: string;
  question: string;
  answer: string;
};

export type FaqGroup = {
  id: string;
  title: string;
  description: string;
  entries: FaqEntry[];
};

export const FAQ_INTRO = {
  title: "Need Help with Something?",
  description:
    "We're here to assist you with any technical questions, account issues, or feedback. Reach out to our support team — we’ll get back to you as soon as possible!",
  supportEmail: "support@example.com",
  tweetUrl: "https://twitter.com/intent/tweet?text=Hello+Support",
};

export const FAQ_GROUPS: readonly FaqGroup[] = [
  {
    id: "general",
    title: "General",
    description: "Here are some common questions about our templates.",
    entries: [
      {
        id: "included",
        question: "What is included in your template purchase?",
        answer:
          "Our templates come with clean source code, comprehensive documentation, SCSS files, and starter project setups for various frameworks (e.g., React, Angular, Laravel).",
      },
      {
        id: "support",
        question: "Do you offer support after purchase?",
        answer:
          "Yes! We provide 6 months of free support for bug fixes, usage questions, and minor updates. You can also extend support if needed.",
      },
      {
        id: "multiple-projects",
        question: "Can I use the template for multiple projects?",
        answer:
          "The standard license allows use in a single end product. For multiple projects, a separate license is required for each use case.",
      },
      {
        id: "frameworks",
        question: "Are the templates compatible with the latest frameworks?",
        answer:
          "Yes, we regularly update our templates to ensure compatibility with the latest versions of frameworks like TailwindCSS, React, Angular, Laravel, and others.",
      },
      {
        id: "figma",
        question: "Do you provide Figma or design files?",
        answer:
          "Yes, we include Figma or design source files with selected templates. Please check the product details or contact us if unsure.",
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    description: "Here are some common questions related to billing and payment.",
    entries: [
      {
        id: "methods",
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit/debit cards, PayPal, and Stripe payments. Some marketplaces may support additional methods.",
      },
      {
        id: "invoice",
        question: "Will I receive an invoice after purchase?",
        answer:
          "Yes, you will receive an official invoice or receipt via email immediately after your purchase is completed.",
      },
      {
        id: "refund-policy",
        question: "Is there a refund policy?",
        answer:
          "Yes, we follow the refund policy of the marketplace where the item was purchased. Please refer to their refund terms or contact us directly if unsure.",
      },
      {
        id: "upgrade",
        question: "Can I upgrade my license later?",
        answer:
          "absolutely! You can upgrade your license at any time by contacting support or purchasing the extended license separately.",
      },
      {
        id: "declined",
        question: "Why was my payment declined?",
        answer:
          "Payment failures may occur due to incorrect card info, insufficient funds, or bank restrictions. Please try another method or contact your provider.",
      },
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    description: "Find answers related to our refund policy and conditions.",
    entries: [
      {
        id: "refund-terms",
        question: "What is your refund policy?",
        answer:
          "We offer refunds within 14 days of purchase if the template is faulty or not as described. Please review the full policy or reach out for clarification.",
      },
      {
        id: "refund-request",
        question: "How do I request a refund?",
        answer:
          "You can request a refund by contacting our support team with your order ID and a brief reason for the request.",
      },
      {
        id: "non-refundable",
        question: "Are there any non-refundable purchases?",
        answer:
          "Custom services, extended licenses, and downloadable assets with confirmed usage typically aren’t refundable.",
      },
    ],
  },
  {
    id: "customization",
    title: "Customization",
    description: "Questions about custom development and template modifications.",
    entries: [
      {
        id: "custom-services",
        question: "Do you offer customization services?",
        answer: "Yes, we offer paid customization services based on your requirements. Contact us for a quote.",
      },
      {
        id: "modify",
        question: "Can I modify the template myself?",
        answer:
          "absolutely! All templates come with full source code and documentation to help you make your own changes.",
      },
      {
        id: "custom-support",
        question: "Will customizing the template affect support?",
        answer:
          "Support is still available, but major custom changes may not be covered under standard support terms.",
      },
    ],
  },
];
