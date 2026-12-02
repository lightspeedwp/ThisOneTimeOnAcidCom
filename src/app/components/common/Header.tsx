/**
 * @fileoverview Site Header with accessible mobile menu
 * 
 * Features:
 * - Full BEM CSS architecture with semantic classes
 * - WCAG 2.2 AA/AAA compliant
 * - Accessible keyboard navigation
 * - Screen reader support with ARIA labels
 * - Focus management
 * - Light/dark mode support
 * 
 * @version 2.0.0
 */

import React, { useState } from 'react';
import { bookSiteData } from "../../data/mock/book-site";
import { grab, useNavigate, useLocation } from "../../lib/router";
import { Navigation } from "./Navigation";
import { SocialLinks } from "./SocialLinks";
import { ThemeToggleES5 } from "./ThemeToggleES5";
import { getCursorEffectsEnabled, setCursorEffectsEnabled } from "./RootLayout";

export function Header() {
  var navData = grab(bookSiteData, "nav") || [];
  var navigate = useNavigate();
  var location = useLocation();
  var cursorState = useState(getCursorEffectsEnabled);
  var cursorEnabled = cursorState[0];
  var setCursorEnabled = cursorState[1];

  function toggleCursorEffects() {
    var next = !cursorEnabled;
    setCursorEnabled(next);
    setCursorEffectsEnabled(next);
  }

  function handleLogoClick(e: any) {
    if (e && e.preventDefault) e.preventDefault();
    navigate('/');
  }

  function handleNavigation(href: string) {
    navigate(href);
  }

  var titleText = "This one time on acid...";

  return React.createElement(
    "header",
    { className: "header", role: "banner" },
    
    // Left: Logo
    React.createElement(
      "div",
      { className: "header__left" },
      React.createElement(
        "a",
        { 
          href: "/", 
          className: "header__logo header__logo--stretchy text-neon-yellow", 
          onClick: handleLogoClick,
          "aria-label": "This one time on acid - Homepage"
        },
        titleText.split('').map(function(char: string, index: number) {
          return React.createElement(
            "span",
            { key: "char-" + index, "aria-hidden": "true" },
            char === " " ? "\u00A0" : char
          );
        })
      )
    ),

    // Center: Empty (for layout balance)
    React.createElement(
      "div",
      { className: "header__center" }
    ),
    
    // Navigation (responsive: inline desktop/tablet, drawer mobile)
    React.createElement(Navigation, {
      currentPath: location.pathname,
      items: navData,
      ariaLabel: "Main navigation",
      onNavigate: handleNavigation
    }),

    // Right: Theme Toggle + Cursor Effects Toggle
    React.createElement(
      "div",
      { className: "header__actions" },

      React.createElement(ThemeToggleES5, null),

      // Cursor effects toggle — desktop only
      React.createElement(
        "button",
        {
          className: "header__cursor-toggle",
          onClick: toggleCursorEffects,
          type: "button",
          title: cursorEnabled ? "Disable cursor effects" : "Enable cursor effects",
          "aria-label": cursorEnabled ? "Disable cursor effects" : "Enable cursor effects",
          "aria-pressed": cursorEnabled
        },
        cursorEnabled ? "[ ✦ ]" : "[ ○ ]"
      )
    )
  );
}