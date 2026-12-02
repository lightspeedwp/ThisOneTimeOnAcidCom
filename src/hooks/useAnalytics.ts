/**
 * T044: Analytics Event Handler
 *
 * Hook for tracking analytics events across the ebook reader.
 * Supports chapter_shared, chapter_viewed, bookmark_added, theme_changed.
 *
 * User Story: US4 - Share Chapter
 */

export interface AnalyticsEvent {
  event_name: string;
  chapter_id?: string;
  chapter_number?: number;
  chapter_title?: string;
  share_method?: 'email' | 'copy_link' | 'twitter' | 'facebook';
  theme?: 'light' | 'dark' | 'system';
  email?: string;
  source?: 'newsletter' | 'read-the-draft' | 'shared-link';
  referral_source?: string;
  bookmark_count?: number;
  timestamp: number;
  session_token?: string;
}

export function useAnalytics() {
  function trackEvent(event: Omit<AnalyticsEvent, 'timestamp'>) {
    const enrichedEvent: AnalyticsEvent = {
      ...event,
      timestamp: Date.now(),
      session_token: localStorage.getItem('toa_session_token') || undefined,
    };

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics]', enrichedEvent);
    }

    // Send to analytics endpoint
    sendAnalyticsEvent(enrichedEvent);
  }

  function trackChapterShared(chapterId: string, chapterNumber: number, chapterTitle: string, method: 'email' | 'copy_link' | 'twitter' | 'facebook') {
    trackEvent({
      event_name: 'chapter_shared',
      chapter_id: chapterId,
      chapter_number: chapterNumber,
      chapter_title: chapterTitle,
      share_method: method,
    });
  }

  function trackChapterViewed(chapterId: string, chapterNumber: number, chapterTitle: string) {
    trackEvent({
      event_name: 'chapter_viewed',
      chapter_id: chapterId,
      chapter_number: chapterNumber,
      chapter_title: chapterTitle,
    });
  }

  function trackBookmarkAdded(chapterId: string, chapterNumber: number, chapterTitle: string) {
    trackEvent({
      event_name: 'bookmark_added',
      chapter_id: chapterId,
      chapter_number: chapterNumber,
      chapter_title: chapterTitle,
    });
  }

  function trackThemeChanged(theme: 'light' | 'dark' | 'system') {
    trackEvent({
      event_name: 'theme_changed',
      theme,
    });
  }

  function trackNewsletterSignup(email: string) {
    trackEvent({
      event_name: 'newsletter_signup',
      email,
      source: 'newsletter',
    });
  }

  function trackNewsletterVerified(email: string) {
    trackEvent({
      event_name: 'newsletter_verified',
      email,
      source: 'newsletter',
    });
  }

  function trackReadTheDraftSignup(email: string, referralSource?: string) {
    trackEvent({
      event_name: 'read_the_draft_signup',
      email,
      source: 'read-the-draft',
      referral_source: referralSource,
    });
  }

  function trackEbookAccess(email: string, source: 'newsletter' | 'read-the-draft' | 'shared-link') {
    trackEvent({
      event_name: 'ebook_access',
      email,
      source,
    });
  }

  function trackChapterNavigation(direction: 'next' | 'prev', chapterId: string, chapterNumber: number) {
    trackEvent({
      event_name: 'chapter_navigation',
      chapter_id: chapterId,
      chapter_number: chapterNumber,
      share_method: direction as any, // Reuse field for direction
    });
  }

  function trackBookmarkRemoved(chapterId: string, chapterNumber: number, chapterTitle: string) {
    trackEvent({
      event_name: 'bookmark_removed',
      chapter_id: chapterId,
      chapter_number: chapterNumber,
      chapter_title: chapterTitle,
    });
  }

  function trackReadingSessionEnd(totalChaptersRead: number, totalTimeSeconds: number) {
    trackEvent({
      event_name: 'reading_session_end',
      chapter_number: totalChaptersRead,
      timestamp: Date.now() - totalTimeSeconds * 1000,
    });
  }

  return {
    trackEvent,
    trackChapterShared,
    trackChapterViewed,
    trackBookmarkAdded,
    trackBookmarkRemoved,
    trackThemeChanged,
    trackNewsletterSignup,
    trackNewsletterVerified,
    trackReadTheDraftSignup,
    trackEbookAccess,
    trackChapterNavigation,
    trackReadingSessionEnd,
  };
}

async function sendAnalyticsEvent(event: AnalyticsEvent) {
  try {
    // For now, we'll queue events in localStorage
    // A production implementation would send to an analytics service
    const events = JSON.parse(localStorage.getItem('toa_analytics_queue') || '[]');
    events.push(event);

    // Keep only last 100 events to prevent localStorage overflow
    if (events.length > 100) {
      events.shift();
    }

    localStorage.setItem('toa_analytics_queue', JSON.stringify(events));

    // In a real implementation, this would POST to /api/analytics or similar
    // await fetch('/api/analytics', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(event),
    // });
  } catch (error) {
    console.error('Failed to track analytics event:', error);
  }
}
