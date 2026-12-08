"use client";

import Link from "next/link";
import { useState } from "react";
import { siteUrl } from "@/lib/site";

const topics = [
  "General enquiry",
  "Partnership",
  "Investment",
  "Careers",
  "Media",
];

export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);

  return (
    <form
      className="form reveal"
      action="https://api.web3forms.com/submit"
      method="POST"
    >
      <input
        type="hidden"
        name="access_key"
        value="c33b4d90-0349-42b1-9309-4c41d7ef5def"
      />
      <input type="hidden" name="subject" value={`${topic} (website)`} />
      <input type="hidden" name="from_name" value="Website contact form" />
      {/* Web3Forms sends the visitor here after a successful message */}
      <input type="hidden" name="redirect" value={`${siteUrl}/thank-you`} />
      <input
        type="checkbox"
        name="botcheck"
        className="hp"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
      />

      <label>
        I am writing about
        <select
          className="field"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        >
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        Name
        <input
          className="field"
          type="text"
          name="name"
          required
          autoComplete="name"
        />
      </label>
      <label>
        Email
        <input
          className="field"
          type="email"
          name="email"
          required
          autoComplete="email"
        />
      </label>
      <label>
        Message
        <textarea className="field" name="message" required />
      </label>
      <button type="submit" className="btn">
        Send message
      </button>
      <p className="form-note">
        We use your details only to respond. See our{" "}
        <Link href="/privacy">privacy notice</Link>.
      </p>
    </form>
  );
}
