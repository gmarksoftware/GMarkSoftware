const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : {};
const API_BASE = (env.VITE_API_URL || '').replace(/\/+$/, '');

/**
 * Sends inquiry or consultation request to the backend POST /api/contact endpoint,
 * which saves the inquiry and delivers an email to the company inbox.
 *
 * @param {Object} params - Form data fields
 * @returns {Promise<{success: boolean, error?: string, result?: any}>}
 */
export async function sendContactEmail(params) {
  try {
    const fullName = (params.fullName || params.name || '').trim();
    const email = (params.email || params.workEmail || '').trim();
    const organization = (params.organization || params.company || '').trim();
    const targetSolution = (params.targetSolution || params.solutionArea || '').trim();
    const requestType = (params.requestType || 'General Inquiry').trim();
    const subject = (params.subject || params.title || targetSolution || 'Website Inquiry').trim();
    const message = (params.message || '').trim();
    const mobile = (params.mobile || params.phone || '').trim();

    if (!fullName) {
      return { success: false, error: 'Please enter your full name.' };
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return { success: false, error: 'Please enter a valid work email address.' };
    }
    if (!message || message.length < 5) {
      return { success: false, error: 'Please enter a message (at least 5 characters).' };
    }

    const payload = {
      fullName,
      email,
      subject,
      message,
      requestType,
      ...(mobile ? { mobile } : {}),
      ...(organization ? { organization } : {}),
      ...(targetSolution ? { targetSolution } : {}),
    };

    const res = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      const result = await res.json().catch(() => ({ ok: true }));
      return { success: true, result };
    }

    const errBody = await res.json().catch(() => null);
    const errMsg = Array.isArray(errBody?.message)
      ? errBody.message.join(', ')
      : errBody?.message || `Request failed (${res.status})`;
    return { success: false, error: errMsg };
  } catch (error) {
    console.error('Contact submission error:', error);
    return {
      success: false,
      error: error?.message || 'Failed to send message. Please try again.',
    };
  }
}
