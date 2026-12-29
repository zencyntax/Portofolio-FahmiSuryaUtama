export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  _gotcha?: string;
}

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'unconfigured' }
  | { status: 'error' };

export async function submitContactForm(payload: ContactPayload): Promise<SubmitResult> {
  // Silently succeed if a bot filled the hidden honeypot field.
  if (payload._gotcha && payload._gotcha.trim().length > 0) {
    return { status: 'sent' };
  }

  const formId = (import.meta.env.VITE_FORMSPREE_ID as string | undefined)?.trim();
  if (!formId) {
    return { status: 'unconfigured' };
  }

  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        message: payload.message,
      }),
    });

    if (res.ok) {
      return { status: 'sent' };
    }
    return { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}
