
import React from "react";

interface ContactInfo {
  address: string;
  phone: { number: string; href: string };
  email: { text: string; href: string };
}

const contactInfo: ContactInfo = {
  address: "612-7 Roanoke Rd, Toronto, ON M3A 1E3, Canada",
  phone: { number: "+1-416-8241228", href: "tel:+1-416-8241228" },
  email: { text: "info@email.com", href: "mailto:info@email.com" },
};

const FooterContactInfo: React.FC = () => {
  return (
    <address className="footer__list footer__list--services">
      <div className="footer__list--address">
        <h6 className="footer__title sp__btttom-10">Address:</h6>
        <p className="footer__desp">{contactInfo.address}</p>
      </div>

      <div className="footer__phone">
        <p className="footer__phonetitle">Phone:</p>
        <a href={contactInfo.phone.href} className="footer__phonenumber">
          {contactInfo.phone.number}
        </a>
      </div>

      <div className="footer__email">
        <p className="footer__emailtitle">Email:</p>
        <a href={contactInfo.email.href} className="footer__emailtext">
          {contactInfo.email.text}
        </a>
      </div>
    </address>
  );
};

export default FooterContactInfo;
