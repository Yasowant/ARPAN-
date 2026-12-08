"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { categories } from "@/lib/products";
import { WhatsAppIcon } from "@/components/Icons";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", interest: "", occasion: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const lines = [
      "Hello ARPANÉ! 🌸",
      form.name && `Name: ${form.name}`,
      form.interest && `Looking for: ${form.interest}`,
      form.occasion && `Occasion: ${form.occasion}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="wa-form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input value={form.name} onChange={set("name")} placeholder="e.g. Priya" required />
        </label>
        <label>
          Looking for
          <select value={form.interest} onChange={set("interest")}>
            <option value="">Choose a category</option>
            {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </label>
      </div>
      <label>
        Occasion
        <select value={form.occasion} onChange={set("occasion")}>
          <option value="">Choose an occasion</option>
          <option>Wedding / Bridal</option>
          <option>Festival</option>
          <option>Party</option>
          <option>Office</option>
          <option>Daily wear</option>
        </select>
      </label>
      <label>
        Message
        <textarea rows={4} value={form.message} onChange={set("message")} placeholder="Colour, size, budget or anything else…" />
      </label>
      <button className="btn btn-wa btn-block" type="submit">
        <WhatsAppIcon size={18} /> Send on WhatsApp
      </button>
    </form>
  );
}
