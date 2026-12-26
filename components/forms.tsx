import React from 'react';
import { COPY } from '../data/copy';
import type { Lang, Text } from '../utils/routes';
import { useLang } from './Site';

export type SendState = 'idle' | 'sending' | 'done' | 'closed' | 'failed';

/** Sends a form to our server. Only says "done" once it has really been saved. */
export async function sendForm(kind: 'newsletter' | 'event', form: HTMLFormElement, lang: Lang): Promise<SendState> {
  try {
    const res = await fetch(`/api/forms/${kind}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), language: lang }),
    });
    if (res.ok) return 'done';
    return res.status === 503 ? 'closed' : 'failed';
  } catch {
    return 'failed';
  }
}

export function StatusLine({ state, done }: { state: SendState; done: Text }) {
  const { t } = useLang();
  const text = { idle: '', sending: '', done: t(done), closed: t(COPY.notOpen), failed: t(COPY.failed) }[state];
  return <p role="status" className="mt-4 min-h-[1.55em] font-medium">{text}</p>;
}
