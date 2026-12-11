/** Dados das páginas `pages-privacy-policy` e `pages-terms-conditions`. */

export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "subheading"; text: string }
  /** Parágrafo final com e-mail de contato (link). */
  | { kind: "contact"; before: string; email: string; /** Margem superior maior, como nos Termos. */ spaced?: boolean }
  | { kind: "effective"; text: string };

export type LegalSection = {
  id: string;
  /** Ausente para subseções "Multiple License" etc., que repetem o bloco anterior. */
  heading?: string;
  blocks: LegalBlock[];
};

export type LegalDocumentData = {
  intro: string;
  sections: LegalSection[];
};

export const EFFECTIVE_DATE = "Effective Date: April 19, 2025";

export const PRIVACY_POLICY: LegalDocumentData = {
  intro:
    "This Privacy Policy explains how we collect, use, and safeguard your personal information when you interact with our website and services.",
  sections: [
    {
      id: "collect",
      heading: "1. Information We Collect",
      blocks: [
        {
          kind: "paragraph",
          text: "We may collect personal details such as your name, email address, payment information, and usage data when you interact with our products or services.",
        },
      ],
    },
    {
      id: "use",
      heading: "2. How We Use Your Information",
      blocks: [
        {
          kind: "paragraph",
          text: "Your information is used to provide, improve, and personalize our services, process transactions, send updates, and ensure security.",
        },
      ],
    },
    {
      id: "sharing",
      heading: "3. Data Sharing",
      blocks: [
        {
          kind: "paragraph",
          text: "We do not sell your personal information. Data may be shared with trusted service providers and partners only when necessary to deliver our services or comply with legal obligations.",
        },
      ],
    },
    {
      id: "cookies",
      heading: "4. Cookies & Tracking",
      blocks: [
        {
          kind: "paragraph",
          text: "Our website may use cookies and similar technologies to enhance your experience, analyze traffic, and provide personalized content. You can manage cookie preferences in your browser settings.",
        },
      ],
    },
    {
      id: "security",
      heading: "5. Data Security",
      blocks: [
        {
          kind: "paragraph",
          text: "We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, or disclosure. However, no method of transmission is 100% secure.",
        },
      ],
    },
    {
      id: "rights",
      heading: "6. Your Rights",
      blocks: [
        {
          kind: "list",
          items: [
            "Access, update, or delete your personal data.",
            "Request a copy of the data we hold about you.",
            "Opt out of marketing communications at any time.",
          ],
        },
      ],
    },
    {
      id: "third-party",
      heading: "7. Third-Party Services",
      blocks: [
        {
          kind: "paragraph",
          text: "Our services may contain links to third-party websites. We are not responsible for the privacy practices of these external sites.",
        },
      ],
    },
    {
      id: "changes",
      heading: "8. Changes to This Policy",
      blocks: [
        {
          kind: "paragraph",
          text: "We may update this Privacy Policy periodically. Updates will be posted on this page with a revised effective date.",
        },
      ],
    },
    {
      id: "contact",
      heading: "9. Contact Us",
      blocks: [
        {
          kind: "contact",
          before: "If you have any questions or concerns about this Privacy Policy, please contact us at ",
          email: "privacy@example.com",
        },
        { kind: "effective", text: EFFECTIVE_DATE },
      ],
    },
  ],
};

export const TERMS_CONDITIONS: LegalDocumentData = {
  intro:
    "Welcome to our website. By accessing or using this site, you agree to be bound by these terms and conditions. Please read them carefully.",
  sections: [
    {
      id: "acceptance",
      heading: "1. Acceptance of Terms",
      blocks: [
        {
          kind: "paragraph",
          text: "By using this website, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.",
        },
      ],
    },
    {
      id: "modifications",
      heading: "2. Modifications",
      blocks: [
        {
          kind: "paragraph",
          text: "We reserve the right to modify these Terms and Conditions at any time. Updated terms will be posted on this page with the revised date. Continued use constitutes acceptance of any changes.",
        },
      ],
    },
    {
      id: "ip",
      heading: "3. Intellectual Property",
      blocks: [
        {
          kind: "paragraph",
          text: "All content, trademarks, graphics, and materials on this website are owned or licensed by us and protected by copyright and intellectual property laws. Unauthorized use is strictly prohibited.",
        },
      ],
    },
    {
      id: "responsibilities",
      heading: "4. User Responsibilities",
      blocks: [
        {
          kind: "list",
          items: [
            "Do not engage in unauthorized copying or distribution.",
            "Do not use the site for illegal or unauthorized purposes.",
            "Do not attempt to gain unauthorized access to the website or its data.",
          ],
        },
      ],
    },
    {
      id: "payment",
      heading: "5. Payment and Refunds",
      blocks: [
        {
          kind: "paragraph",
          text: "All purchases are final unless otherwise specified. Refund requests will be considered on a case-by-case basis. Licensing fees may vary based on usage.",
        },
      ],
    },
    {
      id: "liability",
      heading: "6. Limitation of Liability",
      blocks: [
        {
          kind: "paragraph",
          text: "We are not liable for any indirect, incidental, or consequential damages arising from the use of our products or services.",
        },
      ],
    },
    {
      id: "license-single",
      heading: "7. License Types",
      blocks: [
        { kind: "subheading", text: "Single License" },
        {
          kind: "list",
          items: [
            "Restricted to a single installation.",
            "For use in personal or client work.",
            "Not for redistribution or resale.",
            "GPL terms override where applicable.",
          ],
        },
      ],
    },
    {
      id: "license-multiple",
      blocks: [
        { kind: "subheading", text: "Multiple License" },
        {
          kind: "list",
          items: [
            "Permits multiple installations.",
            "For use in multiple personal or client projects.",
            "Not for resale or redistribution.",
            "GPL terms override where applicable.",
          ],
        },
      ],
    },
    {
      id: "license-extended",
      blocks: [
        { kind: "subheading", text: "Extended License" },
        {
          kind: "list",
          items: [
            "Permits resale or redistribution as part of a larger work.",
            "Allowed in modified or integrated final products.",
            "Licensed components must not be used standalone.",
            "GPL terms override where applicable.",
          ],
        },
      ],
    },
    {
      id: "termination",
      heading: "8. Termination",
      blocks: [
        { kind: "paragraph", text: "We reserve the right to terminate access to our services if you violate any terms." },
      ],
    },
    {
      id: "law",
      heading: "9. Governing Law",
      blocks: [
        {
          kind: "paragraph",
          text: "These Terms are governed by and construed in accordance with the laws of the applicable jurisdiction.",
        },
        {
          kind: "contact",
          before: "For any questions regarding these Terms, please contact us at ",
          email: "support@example.com",
          spaced: true,
        },
        { kind: "effective", text: EFFECTIVE_DATE },
      ],
    },
  ],
};
