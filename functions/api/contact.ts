// Cloudflare Pages Function — handles contact form submissions
// Works alongside static export (output:'export')

interface ContactBody {
  name: string;
  email: string;
  message: string;
}

export async function onRequestPost(context: { request: Request; env: Record<string, string> }) {
  const body = await context.request.json().catch(() => null);

  if (!body) {
    return Response.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const { name, email, message } = body as ContactBody;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return Response.json({ error: 'Please fill in all required fields.' }, { status: 400 });
  }

  // If Formspree ID is configured, forward to Formspree
  const formspreeId = context.env.FORMSPREE_ID;
  if (formspreeId) {
    try {
      const formspreeRes = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (formspreeRes.ok) {
        return Response.json({ success: true });
      }
      const errData = await formspreeRes.json().catch(() => ({}));
      return Response.json(
        { error: (errData as { error?: string }).error || 'Form submission failed.' },
        { status: formspreeRes.status }
      );
    } catch {
      return Response.json({ error: 'Unable to forward message. Please try again later.' }, { status: 500 });
    }
  }

  // Fallback: no Formspree configured
  return Response.json(
    { error: 'Contact form is not configured. Please set FORMSPREE_ID in Cloudflare Pages environment variables.' },
    { status: 500 }
  );
}
