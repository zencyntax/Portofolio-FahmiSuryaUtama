export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export type SubmitResult =
  | { status: 'sent' }
  | { status: 'unconfigured' }
  | { status: 'error' };

export async function submitContactForm(payload: ContactPayload): Promise<SubmitResult> {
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
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      return { status: 'sent' };
    }
    return { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}
