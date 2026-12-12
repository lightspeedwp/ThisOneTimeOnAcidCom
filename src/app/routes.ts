import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import * as Sentry from "@sentry/react";
import { RootLayout } from "./components/common/RootLayout";

var sentryCreateBrowserRouter = Sentry.wrapCreateBrowserRouterV7(createBrowserRouter);

function lazyPage(loader: () => Promise<any>, name: string) {
  return lazy(() => loader().then((m) => ({ default: m[name] })));
}

var BookHomePage    = lazyPage(() => import("./components/pages/book-site/BookHomePage"),         "BookHomePage");
var TheBookPage     = lazyPage(() => import("./components/pages/book-site/TheBookPage"),           "TheBookPage");
var ReadDraftPage   = lazyPage(() => import("./components/pages/book-site/ReadDraftPage"),         "ReadDraftPage");
var AboutAshPage    = lazyPage(() => import("./components/pages/book-site/AboutAshPage"),          "AboutAshPage");
var WaitlistPage    = lazyPage(() => import("./components/pages/book-site/WaitlistPage"),          "WaitlistPage");
var JournalPage     = lazyPage(() => import("./components/pages/book-site/JournalPage"),           "JournalPage");
var JournalSinglePage = lazyPage(() => import("./components/pages/book-site/JournalSinglePage"),   "JournalSinglePage");
var EventsPage      = lazyPage(() => import("./components/pages/book-site/EventsPage"),            "EventsPage");
var SpeakingWorkshopsPage = lazyPage(() => import("./components/pages/book-site/SpeakingWorkshopsPage"), "SpeakingWorkshopsPage");
var ContactPage     = lazyPage(() => import("./components/pages/book-site/ContactPage"),           "ContactPage");
var PrivacyPage     = lazyPage(() => import("./components/pages/book-site/PrivacyPage"),           "PrivacyPage");
var TermsPage       = lazyPage(() => import("./components/pages/book-site/TermsPage"),             "TermsPage");
var MediaPressPage  = lazyPage(() => import("./components/pages/book-site/MediaPressPage"),        "MediaPressPage");
var ThankYouPage    = lazyPage(() => import("./components/pages/book-site/ThankYouPage"),          "ThankYouPage");
var EbookPageLegacy       = lazyPage(() => import("./components/pages/about/EbookPage"),                 "EbookPage");
var SearchResultsPage = lazyPage(() => import("./components/pages/search/SearchResultsPage"),      "SearchResultsPage");
var SitemapPage     = lazyPage(() => import("./components/pages/SitemapPage"),                     "SitemapPage");
var StyleGuidePage  = lazyPage(() => import("./components/pages/StyleGuidePage"),                  "StyleGuidePage");
var NotFoundPage    = lazyPage(() => import("./components/pages/NotFoundPage"),                    "NotFoundPage");
// Spec 007: Book Distribution Pages (Phase 3)
var NewsletterPage      = lazyPage(() => import("../pages/NewsletterPage"),                      "default");
var NewsletterThankYouPage = lazyPage(() => import("../pages/NewsletterThankYouPage"),           "default");
// Spec 007: Book Distribution Pages (Phase 4)
var ReadTheDraftPage    = lazyPage(() => import("../pages/ReadTheDraftPage"),                   "default");
var ReadTheDraftThankYouPage = lazyPage(() => import("../pages/ReadTheDraftThankYouPage"),      "default");
var WaitlistThankYouPage = lazyPage(() => import("../pages/WaitlistThankYouPage"),              "default");
var ContactThankYouPage  = lazyPage(() => import("../pages/ContactThankYouPage"),               "default");
var EbookPage           = lazyPage(() => import("../pages/EbookPage"),                          "default");

var routeConfig = [
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true,                Component: BookHomePage },
      { path: "the-book",           Component: TheBookPage },
      // Spec 007: Read the Draft landing & ebook (Phase 4: US2)
      { path: "read-the-draft",     Component: ReadTheDraftPage },
      { path: "read-the-draft/thank-you", Component: ReadTheDraftThankYouPage },
      { path: "read-the-book",      Component: ReadDraftPage },
      { path: "thank-you",          Component: ThankYouPage },
      // Spec 007: Newsletter signup flow (Phase 3: US1)
      { path: "newsletter",         Component: NewsletterPage },
      { path: "newsletter/thank-you", Component: NewsletterThankYouPage },
      // Spec 007: Ebook reader (Phase 4: US2)
      { path: "ebook",              Component: EbookPage },
      { path: "ebook/:chapterId",   Component: EbookPage },
      { path: "about-ash",          Component: AboutAshPage },
      { path: "waitlist",           Component: WaitlistPage },
      { path: "waitlist/thank-you", Component: WaitlistThankYouPage },
      { path: "journal",            Component: JournalPage },
      { path: "journal/:slug",      Component: JournalSinglePage },
      // HIDDEN from navigation: noindex, nofollow, sitemap excluded (Decision 7)
      { path: "events",             Component: EventsPage, meta: { hidden: true, robots: "noindex, nofollow" } },
      { path: "speaking",           Component: SpeakingWorkshopsPage, meta: { hidden: true, robots: "noindex, nofollow" } },
      { path: "contact",            Component: ContactPage },
      { path: "contact/thank-you",  Component: ContactThankYouPage },
      { path: "privacy",            Component: PrivacyPage },
      { path: "terms",              Component: TermsPage },
      { path: "media",              Component: MediaPressPage, meta: { hidden: true, robots: "noindex, nofollow" } },
      { path: "search",             Component: SearchResultsPage },
      { path: "sitemap",            Component: SitemapPage },
      { path: "style-guide",        Component: StyleGuidePage },
      { path: "*",                  Component: NotFoundPage }
    ]
  }
];

export var router = sentryCreateBrowserRouter(routeConfig);
