import React from 'react';
import { setSEO, setSchema } from '../../../utils/seo';
import { pageSEO } from '../../../data/mock/seo/pages';

export function TermsPage() {
  React.useEffect(function() {
    setSEO(pageSEO.terms || {
      title: 'Terms of Service — This One Time on Acid',
      description: 'Terms of Service for thisonetimeonacid.com. Please read these terms carefully.',
      canonical: 'https://thisonetimeonacid.com/terms',
      robots: 'index, follow'
    });
    setSchema({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Terms of Service",
      "url": "https://thisonetimeonacid.com/terms",
      "description": "Terms of Service for This One Time on Acid.",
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
        React.createElement("h1", { className: "heading-hero text-neon-pink" }, "Terms of Service"),
        React.createElement(
          "p",
          { className: "text-lead text-neon-yellow" },
          "Please read these terms carefully before using our site."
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
          "Use of Site"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "This One Time on Acid ("
        ),
        React.createElement("em", null, "the Site"),
        React.createElement(
          "p",
          { className: "text-body" },
          ") is provided for personal, non-commercial use only. You agree to use this site only for lawful purposes and in a way that does not infringe upon the rights of others or restrict their use and enjoyment of the web."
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
          "Intellectual Property Rights"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "All content on This One Time on Acid — including text, images, designs, and code — is the intellectual property of Ash Shaw or used with permission. This includes the book content, artwork, photographs, and design elements."
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "You may view and print content for personal use only. Reproduction, distribution, or commercial use of any content without written permission is prohibited."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "If you find your work has been used without permission, please contact us immediately to report the issue."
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
          "User Content"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "Any content you submit (comments, messages, feedback) may be used by us to improve our site and services. By submitting content, you grant us a non-exclusive, worldwide, royalty-free license to use it."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "You are solely responsible for any content you submit. Do not submit content that is illegal, defamatory, infringing, or otherwise unlawful."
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
          "Disclaimer of Warranties"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "This One Time on Acid is provided on an "
        ),
        React.createElement("em", null, "as-is"),
        React.createElement(
          "p",
          { className: "text-body" },
          " basis without warranties of any kind, either expressed or implied. We do not warrant that the site will be uninterrupted or error-free, nor do we make any warranty as to the results that may be obtained from using the site."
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
          "Limitation of Liability"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "In no event shall Ash Shaw or This One Time on Acid be liable for any direct, indirect, incidental, special, or consequential damages arising out of or related to your use of this site, including but not limited to loss of data, lost profits, or business interruption."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "This limitation applies even if we have been advised of the possibility of such damages."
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
          "Third-Party Links"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "This site may contain links to third-party websites. We are not responsible for the content, accuracy, or practices of these external sites. Your use of third-party sites is governed by their own terms and privacy policies."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "We do not endorse any third-party products or services unless explicitly stated."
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
          "Changes to Terms"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-md" },
          "We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the site."
        ),
        React.createElement(
          "p",
          { className: "text-body" },
          "Your continued use of the site following any changes constitutes your acceptance of the new terms."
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
          "Contact"
        ),
        React.createElement(
          "p",
          { className: "text-body space-bottom-lg" },
          "If you have questions about these Terms of Service, please contact us at:"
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
