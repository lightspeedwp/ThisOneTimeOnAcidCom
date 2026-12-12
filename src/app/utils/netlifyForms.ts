/**
 * Netlify Forms Transport Layer
 *
 * Handles form submission to Netlify via URL-encoded POST requests.
 * No personal data logging. No browser persistence.
 */

export interface FormSubmissionResult {
  success: boolean;
  error?: string;
}

const SUBMISSION_TIMEOUT_MS = 3000;
const NETLIFY_ENDPOINT = '/';

/**
 * Submit a form to Netlify via URL-encoded POST.
 *
 * @param formElement - The HTML form element to submit
 * @param formName - The form name (matches Netlify form declaration)
 * @returns Promise resolving to submission result
 *
 * @example
 * const result = await submitNetlifyForm(formElement, 'draft-unlock');
 * if (result.success) {
 *   console.log('Form submitted successfully');
 * } else {
 *   console.error('Submission failed:', result.error);
 * }
 */
export async function submitNetlifyForm(
  formElement: HTMLFormElement,
  formName: string
): Promise<FormSubmissionResult> {
  try {
    // Capture form data synchronously
    const formData = new FormData(formElement);

    // Convert to URLSearchParams (preserves encoding, multiline text, special chars)
    const params = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      // Handle multiple values for same key (arrays)
      params.append(key, String(value));
    }

    // Add form-name as Netlify requires
    params.set('form-name', formName);

    // Create fetch with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

    try {
      const response = await fetch(NETLIFY_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      // Handle HTTP error responses
      if (!response.ok) {
        const errorMsg = `HTTP ${response.status}: ${response.statusText}`;
        console.error(`Form submission failed: ${errorMsg}`);
        return {
          success: false,
          error: `Request failed. Please check your connection and try again.`,
        };
      }

      // Verify response is JSON (Netlify returns 200 OK with JSON)
      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        console.error(`Unexpected response type: ${contentType}`);
        return {
          success: false,
          error: `Invalid server response. Please try again.`,
        };
      }

      // Parse response
      const responseData = await response.json();

      // Check for Netlify success response
      if (responseData && typeof responseData === 'object') {
        return {
          success: true,
        };
      }

      return {
        success: false,
        error: `Server returned unexpected response format.`,
      };
    } finally {
      clearTimeout(timeoutId);
    }
  } catch (error) {
    // Handle specific error types
    if (error instanceof TypeError) {
      // Network error
      console.error(`Network error: ${error.message}`);
      return {
        success: false,
        error: `Network error. Please check your connection and try again.`,
      };
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      // Timeout
      console.error(`Form submission timed out after ${SUBMISSION_TIMEOUT_MS}ms`);
      return {
        success: false,
        error: `Request timed out. Please check your connection and try again.`,
      };
    }

    // Unexpected error
    console.error(`Unexpected error during form submission: ${error}`);
    return {
      success: false,
      error: `An unexpected error occurred. Please try again.`,
    };
  }
}
