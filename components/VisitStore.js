import { site, fullAddress, mapEmbedUrl, mapDirectionsUrl, whatsappLink } from "@/lib/site";
import { PinIcon, PhoneIcon, ClockIcon, WhatsAppIcon } from "./Icons";

export default function VisitStore({ heading = true }) {
  return (
    <section className="section visit" id="visit">
      <div className="container">
        {heading && (
          <div className="section-head">
            <span className="eyebrow">Visit the Boutique</span>
            <h2>Find us in Tughlakabad Extension</h2>
            <p>Come try on the collection in person — our team will help you find the perfect fit.</p>
          </div>
        )}

        <div className="visit-grid">
          <div className="visit-info">
            <div className="info-row">
              <span className="info-icon"><PinIcon /></span>
              <div>
                <h4>Address</h4>
                <p>ARPANÉ Women&apos;s Collection<br />{fullAddress}</p>
              </div>
            </div>
            <div className="info-row">
              <span className="info-icon"><PhoneIcon /></span>
              <div>
                <h4>Call / WhatsApp</h4>
                <p><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></p>
              </div>
            </div>
            <div className="info-row">
              <span className="info-icon"><ClockIcon /></span>
              <div>
                <h4>Store Hours</h4>
                {site.hours.map((h) => (
                  <p key={h.days}>{h.days}: <strong>{h.time}</strong></p>
                ))}
              </div>
            </div>

            <div className="landmarks">
              <h4>How to reach</h4>
              <ul>
                {site.landmarks.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </div>

            <div className="visit-actions">
              <a className="btn btn-primary" href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer">
                <PinIcon size={18} /> Get Directions
              </a>
              <a className="btn btn-wa" href={whatsappLink("Hi ARPANÉ! Please share your exact store location.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Ask for Location
              </a>
            </div>
          </div>

          <div className="map-wrap">
            <iframe
              title="ARPANÉ location — Tughlakabad Extension, New Delhi"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
