import React from 'react';
import { setSEO, setSchema } from '../../../utils/seo';
import { pageSEO } from '../../../data/mock/seo/pages';

export function PrivacyPage() {
  React.useEffect(function() {
    setSEO(pageSEO.privacy || {
      title: 'Privacy Policy — This One Time on Acid',
      description: 'Privacy policy for thisonetieonacid.com. We respect your data and privacy.',
      canonical: 'https://thisonetimeonacid.com/privacy',
      robots: 'index, follow'
    });
    setSchema({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy",
      "url": "https://thisonetimeonacid.com/privacy",
      "description": "Privacy policy for This One Time on Acid.",
      "isPartOf": {
        "@type": "WebSite",
        "name": "This One Time on Acid",
        "url": "https://thisonetimeonacid.com"
      }
    });
    return function() { setSchema(null); };
  }, []);

  return React.createElement(
    "main",
    { id: "main-content", className: "page-layout" },
    React.createElement(
      "section",
      { className: "section" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow text-center" },
        React.createElement("span", { className: "eyebrow" }, "Legal"),
        React.createElement("h1", { className: "heading-hero text-neon-pink" }, "Privacy Policy"),
        React.createElement(
          "p",
          { className: "text-lead text-neon-yellow" },
          "How we collect, use, and protect your information."
        )
      )
    ),

    React.createElement(
      "section",
      { className: "section section--dark" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow" },
        React.createElement(
          "h2",
          { className: "heading-section space-bottom-lg" },
          "Data Collection"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "This One Time on Acid collects minimal personal data. We only collect information you voluntarily provide through forms on our site, such as newsletter signups, contact inquiries, and ebook access requests."
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "We may collect usage information through analytics tools to understand how visitors use our site and improve user experience. This includes page views, referral sources, and general location data (at country level only)."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "No sensitive personal information (payment details, health data, etc.) is collected directly by us. All transactions are processed by trusted third-party payment providers."
        )
      )
    ),

    React.createElement(
      "section",
      { className: "section" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow" },
        React.createElement(
          "h2",
          { className: "heading-section space-bottom-lg" },
          "Cookies"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "We use cookies for essential functionality such as session management and user preferences. These cookies are necessary for the site to function properly."
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "Analytics cookies may be set by third-party services. You can disable these in your browser settings or opt out through our cookie preferences."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "No tracking cookies are used to follow you across other websites without your consent."
        )
      )
    ),

    React.createElement(
      "section",
      { className: "section section--dark" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow" },
        React.createElement(
          "h2",
          { className: "heading-section space-bottom-lg" },
          "Data Usage"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "Information you provide is used solely for the purpose stated at collection. Email addresses from newsletter signups are used only to send you updates about This One Time on Acid and related projects."
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "We will not sell, trade, or share your personal information with third parties except as required by law or as necessary to provide services you've requested."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "You can unsubscribe from newsletters at any time by clicking the unsubscribe link in any email or contacting us directly."
        )
      )
    ),

    React.createElement(
      "section",
      { className: "section" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow" },
        React.createElement(
          "h2",
          { className: "heading-section space-bottom-lg" },
          "Data Security"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "We take data security seriously. Our site uses HTTPS encryption for all data transmission and maintains secure practices for data storage and access."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "While we implement industry-standard security measures, no method of transmission or storage over the internet is completely secure. We encourage you to use strong passwords and protect your account credentials."
        )
      )
    ),

    React.createElement(
      "section",
      { className: "section section--dark" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow" },
        React.createElement(
          "h2",
          { className: "heading-section space-bottom-lg" },
          "Your Rights"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "You have the right to access, correct, or delete your personal information. If you wish to exercise these rights, please contact us directly."
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "Residents of the EU, UK, and similar jurisdictions may have additional rights under GDPR and similar regulations. We comply with these requirements."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "We will not use your data for automated decision-making or profiling without your consent."
        )
      )
    ),

    React.createElement(
      "section",
      { className: "section" },
      React.createElement(
        "div",
        { className: "section__container section__container--narrow" },
        React.createElement(
          "h2",
          { className: "heading-section space-bottom-lg" },
          "Questions?"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-lg" },
          "If you have questions about this privacy policy or how we handle your data, please reach out to us at:"
        ),
        React.createElement(
          "p",
          { className: "text-body text-neon-yellow" },
          "ashley@lightspeedwp.agency"
        ),
        React.createElement(
          "p",
          { className: "text-fine space-top-lg" },
          "Last updated: December 2026"
        )
      )
    )
  );
}
