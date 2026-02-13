/**
 * utils/sanitize.js
 * Input sanitization and form validation utilities.
 * Used by the Feedback form to prevent XSS and bad input.
 */

// ── Field length limits ──────────────────────────────────
export const LIMITS = {
  name:    { max: 80,   label: 'Name' },
  email:   { max: 254,  label: 'Email' },
  topic:   { max: 200,  label: 'Topic' },
  message: { max: 2000, label: 'Message' },
};

/**
 * Strips HTML tags and dangerous characters from a string.
 * Prevents XSS from being stored or reflected.
 */
export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')           // strip HTML tags
    .replace(/javascript:/gi, '')       // strip js: URIs
    .replace(/on\w+\s*=/gi, '')         // strip event handlers
    .replace(/[<>]/g, '')               // strip remaining angle brackets
    .trim();
}

/**
 * Validates an email address against RFC 5322 simplified pattern.
 */
export function isValidEmail(email) {
  const pattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;
  return pattern.test(email);
}

/**
 * Checks if a string contains only safe printable characters.
 * Rejects null bytes and control characters.
 */
export function isSafeString(value) {
  // eslint-disable-next-line no-control-regex
  return !/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(value);
}

/**
 * Validates the full feedback form.
 * Returns { valid: boolean, errors: { field: string } }
 */
export function validateForm(form) {
  const errors = {};

  // Honeypot must be empty (bot check)
  if (form._honeypot && form._honeypot.length > 0) {
    return { valid: false, errors: { _honeypot: 'Bot detected' }, isBot: true };
  }

  // Name (optional but bounded)
  if (form.name) {
    if (form.name.length > LIMITS.name.max) {
      errors.name = `Name must be under ${LIMITS.name.max} characters`;
    }
    if (!isSafeString(form.name)) {
      errors.name = 'Name contains invalid characters';
    }
  }

  // Email (required)
  if (!form.email || form.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address';
  } else if (form.email.length > LIMITS.email.max) {
    errors.email = `Email must be under ${LIMITS.email.max} characters`;
  }

  // Topic (required when type === 'topic')
  if (form.type === 'topic') {
    if (!form.topic || form.topic.trim() === '') {
      errors.topic = 'Please enter a topic';
    } else if (form.topic.length > LIMITS.topic.max) {
      errors.topic = `Topic must be under ${LIMITS.topic.max} characters`;
    } else if (!isSafeString(form.topic)) {
      errors.topic = 'Topic contains invalid characters';
    }
  }

  // Message (required when type === 'feedback')
  if (form.type === 'feedback') {
    if (!form.message || form.message.trim() === '') {
      errors.message = 'Please write your feedback';
    } else if (form.message.length > LIMITS.message.max) {
      errors.message = `Message must be under ${LIMITS.message.max} characters`;
    } else if (!isSafeString(form.message)) {
      errors.message = 'Message contains invalid characters';
    }
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

/**
 * Sanitizes all fields in a form object before submission.
 */
export function sanitizeForm(form) {
  return {
    name:    sanitizeText(form.name    || ''),
    email:   sanitizeText(form.email   || '').toLowerCase(),
    type:    form.type === 'topic' ? 'topic' : 'feedback',
    topic:   sanitizeText(form.topic   || ''),
    message: sanitizeText(form.message || ''),
  };
}
