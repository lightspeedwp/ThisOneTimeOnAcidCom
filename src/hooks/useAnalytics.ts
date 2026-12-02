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

  return {
    trackEvent,
    trackChapterShared,
    trackChapterViewed,
    trackBookmarkAdded,
    trackThemeChanged,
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
