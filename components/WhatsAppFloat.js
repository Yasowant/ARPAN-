"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const quick = [
  "Hi ARPANÉ! I want to see your new arrivals.",
  "Hi! Do you have bridal lehengas available?",
  "Hi! Please share your saree collection.",
  "Hi! What are your store timings today?",
];

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  return (
    <div className={`wa-float ${open ? "is-open" : ""}`}>
      {open && (
        <div className="wa-panel" role="dialog" aria-label="Chat with ARPANÉ on WhatsApp">
          <div className="wa-panel-head">
            <strong>ARPANÉ</strong>
            <span>Typically replies within minutes</span>
          </div>
          <div className="wa-panel-body">
            <p className="wa-bubble">Namaste! 🌸 How can we help you today?</p>
            {quick.map((q) => (
              <a key={q} className="wa-quick" href={whatsappLink(q)} target="_blank" rel="noopener noreferrer">{q}</a>
            ))}
          </div>
        </div>
      )}
      <button className="wa-btn" onClick={() => setOpen((o) => !o)} aria-label="Chat on WhatsApp">
        {open ? <span className="wa-close">×</span> : <WhatsAppIcon size={30} />}
      </button>
    </div>
  );
}
