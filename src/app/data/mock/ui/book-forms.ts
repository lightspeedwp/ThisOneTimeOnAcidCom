/**
 * Specification 016: Netlify Forms Configuration
 * Form identity definitions, copy, validation, and routing
 */

// Form identity enum for type-safe form references
export enum ENQUIRY_TYPES {
  MEDIA = 'media',
  SPEAKING = 'speaking',
  EVENTS = 'events',
  PUBLISHER = 'publisher',
  GENERAL = 'general',
}

// Form submission success routes
export const FORM_SUCCESS_ROUTES = {
  'draft-unlock': '/read-the-draft-thank-you',
  waitlist: '/waitlist-thank-you',
  contact: '/contact-thank-you',
} as const;

// Form copy, labels, and validation messages
export const FORM_COPY = {
  'draft-unlock': {
    name: 'Draft Unlock Form',
    formName: 'draft-unlock',
    submitButtonLabel: 'Send me the draft',
    successMessage: 'Check your email for the draft link.',
    errorMessage: 'Something went wrong. Please try again.',
    fields: {
      email: {
        label: 'Email address',
        required: true,
        type: 'email',
        validationMessage: 'Please enter a valid email address.',
      },
      name: {
        label: 'Your name (optional)',
        required: false,
        type: 'text',
      },
    },
    description: 'Get exclusive early access to This One Time On Acid (The Draft).',
  },
  waitlist: {
    name: 'Waitlist Form',
    formName: 'waitlist',
    submitButtonLabel: 'Join the waitlist',
    successMessage: "You're on the list! We'll be in touch when it's ready.",
    errorMessage: 'Something went wrong. Please try again.',
    fields: {
      email: {
        label: 'Email address',
        required: true,
        type: 'email',
        validationMessage: 'Please enter a valid email address.',
      },
      name: {
        label: 'Your name (optional)',
        required: false,
        type: 'text',
      },
      enquiryType: {
        label: 'What are you interested in?',
        required: false,
        type: 'select',
        options: [
          { value: ENQUIRY_TYPES.MEDIA, label: 'Media & Press' },
          { value: ENQUIRY_TYPES.SPEAKING, label: 'Speaking Engagements' },
          { value: ENQUIRY_TYPES.EVENTS, label: 'Events & Workshops' },
          { value: ENQUIRY_TYPES.PUBLISHER, label: 'Publisher Inquiries' },
          { value: ENQUIRY_TYPES.GENERAL, label: 'General Inquiry' },
        ],
      },
    },
    description: 'Be the first to know when the full book launches.',
  },
  contact: {
    name: 'Contact Form',
    formName: 'contact',
    submitButtonLabel: 'Send message',
    successMessage: "Thanks for reaching out. I'll get back to you soon.",
    errorMessage: 'Something went wrong. Please try again.',
    fields: {
      email: {
        label: 'Email address',
        required: true,
        type: 'email',
        validationMessage: 'Please enter a valid email address.',
      },
      name: {
        label: 'Your name',
        required: true,
        type: 'text',
        validationMessage: 'Please enter your name.',
      },
      enquiryType: {
        label: 'What is this about?',
        required: true,
        type: 'select',
        validationMessage: 'Please select a category.',
        options: [
          { value: ENQUIRY_TYPES.MEDIA, label: 'Media & Press' },
          { value: ENQUIRY_TYPES.SPEAKING, label: 'Speaking Engagements' },
          { value: ENQUIRY_TYPES.EVENTS, label: 'Events & Workshops' },
          { value: ENQUIRY_TYPES.PUBLISHER, label: 'Publisher Inquiries' },
          { value: ENQUIRY_TYPES.GENERAL, label: 'General Inquiry' },
        ],
      },
      message: {
        label: 'Your message',
        required: true,
        type: 'textarea',
        validationMessage: 'Please enter your message.',
        minLength: 10,
      },
    },
    description: 'Get in touch. I read and respond to every message.',
  },
} as const;

// Form submission destinations (Netlify form names)
export const FORM_DESTINATIONS = {
  'draft-unlock': 'draft-unlock',
  waitlist: 'waitlist',
  contact: 'contact',
} as const;

// Form contracts: field names expected by Netlify
export const FORM_FIELD_CONTRACTS = {
  'draft-unlock': {
    requiredFields: ['email'],
    optionalFields: ['name'],
  },
  waitlist: {
    requiredFields: ['email'],
    optionalFields: ['name', 'enquiryType'],
  },
  contact: {
    requiredFields: ['email', 'name', 'enquiryType', 'message'],
    optionalFields: [],
  },
} as const;

// Type-safe form identifier type
export type FormIdentity = keyof typeof FORM_COPY;

// Validation rules for form submission
export const FORM_VALIDATION_RULES = {
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    maxLength: 254,
  },
  name: {
    maxLength: 100,
  },
  message: {
    minLength: 10,
    maxLength: 5000,
  },
} as const;

/**
 * Get form configuration by identity
 * @param formId - The form identity key
 * @returns Form configuration object
 */
export function getFormConfig(formId: FormIdentity) {
  return {
    copy: FORM_COPY[formId],
    destination: FORM_DESTINATIONS[formId],
    successRoute: FORM_SUCCESS_ROUTES[formId],
    fieldContract: FORM_FIELD_CONTRACTS[formId],
  };
}

/**
 * Validate a form value against rules
 * @param fieldName - The field name
 * @param value - The value to validate
 * @returns Validation result
 */
export function validateFormField(fieldName: string, value: string): { valid: boolean; error?: string } {
  const rules = FORM_VALIDATION_RULES[fieldName as keyof typeof FORM_VALIDATION_RULES];

  if (!rules) {
    return { valid: true };
  }

  if ('pattern' in rules && !rules.pattern.test(value)) {
    return { valid: false, error: 'Invalid format' };
  }

  if ('maxLength' in rules && value.length > rules.maxLength) {
    return { valid: false, error: `Maximum ${rules.maxLength} characters allowed` };
  }

  if ('minLength' in rules && value.length < rules.minLength) {
    return { valid: false, error: `Minimum ${rules.minLength} characters required` };
  }

  return { valid: true };
}
