'use client';

import { useState } from 'react';
import { PROFILE } from '../../data/portfolio';

export default function EnquiryForm({ idPrefix = 'contact' }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [statusMsg, setStatusMsg] = useState('');

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Add a project subject.';
    if (values.message.trim().length < 6) {
      next.message = 'Write a few details about what you need built.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setState('sending');
    setStatusMsg('Sending message...');

    try {
      const body = new FormData();
      body.append('service_id', PROFILE.emailjs.serviceId);
      body.append('template_id', PROFILE.emailjs.templateId);
      body.append('user_id', PROFILE.emailjs.publicKey);
      body.append('name', values.name.trim());
      body.append('email', values.email.trim());
      body.append('subject', values.subject.trim());
      body.append('message', values.message.trim());

      const res = await fetch(PROFILE.emailjs.endpoint, {
        method: 'POST',
        body,
      });

      if (!res.ok) throw new Error('Email service responded with an error');
      setState('sent');
      setStatusMsg('Message delivered cleanly. I will get back to you soon.');
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch {
      setState('error');
      setStatusMsg(
        `Could not reach EmailJS right now. You can email me directly at ${PROFILE.email}.`
      );
    }
  };

  return (
    <form className="owl-form spotlight-card" onSubmit={handleSubmit} noValidate>
      <div className="owl-form__row">
        <label className="owl-field" htmlFor={`${idPrefix}-name`}>
          <span>Name</span>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange('name')}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <p className="owl-field__err">{errors.name}</p>}
        </label>

        <label className="owl-field" htmlFor={`${idPrefix}-email`}>
          <span>Email</span>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="owl-field__err">{errors.email}</p>}
        </label>
      </div>

      <label className="owl-field" htmlFor={`${idPrefix}-subject`}>
        <span>Subject</span>
        <input
          id={`${idPrefix}-subject`}
          name="subject"
          type="text"
          placeholder="AI model, web app, UI design or 3D build"
          value={values.subject}
          onChange={handleChange('subject')}
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && <p className="owl-field__err">{errors.subject}</p>}
      </label>

      <label className="owl-field" htmlFor={`${idPrefix}-message`}>
        <span>Message</span>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          placeholder="Tell me about your idea, dataset or timeline..."
          value={values.message}
          onChange={handleChange('message')}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <p className="owl-field__err">{errors.message}</p>}
      </label>

      <div className="owl-form__actions">
        <button
          className="btn-ember"
          type="submit"
          disabled={state === 'sending'}
        >
          {state === 'sending'
            ? 'Sending...'
            : state === 'sent'
              ? 'Send Another Note'
              : 'Send Message'}
        </button>
      </div>

      {statusMsg && (
        <p
          className={`owl-form__status is-${state}`}
          role="status"
          aria-live="polite"
        >
          {statusMsg}
        </p>
      )}
    </form>
  );
}
