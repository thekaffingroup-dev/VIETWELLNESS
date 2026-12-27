import React, { useState } from 'react';
import { COPY } from '../data/copy';
import { sendForm, SendState, StatusLine } from './forms';
import { Title, useLang } from './Site';

export default function Newsletter() {
  const { lang, t } = useLang();
  const [state, setState] = useState<SendState>('idle');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    const result = await sendForm('newsletter', form, lang);
    setState(result);
    if (result === 'done') form.reset();
  };

  return (
    <section className="flex flex-wrap">
      <img
        src="/images/outdoor-class.webp"
        alt={t({
          vi: 'Một phụ nữ mỉm cười trong lớp tập ngoài trời',
          en: 'A smiling woman at an outdoor group class',
          ko: '야외 그룹 클래스에서 미소 짓는 여성',
          zh: '户外团体课上微笑的女士',
          es: 'Una mujer sonriendo en una clase grupal al aire libre',
          fr: 'Une femme souriante lors d’un cours collectif en plein air',
        })}
        loading="lazy"
        className="block h-[clamp(360px,38vw,520px)] w-full min-w-0 flex-[1_1_380px] object-cover object-[50%_30%]"
      />
      <div className="pad flex min-w-0 flex-[1_1_380px] flex-col justify-center bg-seafoam py-12">
        <h2 className="text-[clamp(46px,5.4vw,76px)] leading-[0.98] tracking-[-0.03em]"><Title {...COPY.weekendList} /></h2>
        <p className="mb-7 mt-4">{t(COPY.weekendText)}</p>
        <form onSubmit={submit} className="flex flex-wrap gap-3">
          <input type="email" name="email" required maxLength={200} aria-label={t(COPY.email)} placeholder={t(COPY.email)} autoComplete="email" className="h-[52px] min-w-0 flex-[1_1_220px] rounded-full bg-white px-6 placeholder:text-deep/70" />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button type="submit" disabled={state === 'sending'} className="btn h-[52px]">{t(state === 'sending' ? COPY.sending : COPY.signUp)}</button>
        </form>
        <StatusLine state={state} done={COPY.signedUp} />
      </div>
    </section>
  );
}
