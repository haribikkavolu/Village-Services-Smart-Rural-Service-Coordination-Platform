import React from 'react';
import { ArrowLeft, Phone, User, Mail } from 'lucide-react';
import './Contacts.css';

const Contacts = ({ onBack }) => {
  const contacts = [
    {
      id: 1,
      name: 'Manigreev',
      phone: '7997749122',
      role: 'Support Manager',
      photo: 'https://ui-avatars.com/api/?name=Manigreev&background=random&color=fff&size=150'
    },
    {
      id: 2,
      name: 'Harsha Vardhan',
      phone: '6281395411',
      role: 'Technical Lead',
      photo: 'https://ui-avatars.com/api/?name=Harsha+Vardhan&background=random&color=fff&size=150'
    }
  ];

  return (
    <div className="contacts-container">
      <div className="header-section">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
        <h2>Contact Us</h2>
        <p className="subtitle">Get in touch with our team for any assistance or inquiries.</p>
      </div>

      <div className="contacts-grid">
        {contacts.map((contact) => (
          <div className="contact-card" key={contact.id}>
            <div className="contact-photo-container">
              <img src={contact.photo} alt={contact.name} className="contact-photo" />
            </div>
            <div className="contact-info">
              <h3>{contact.name}</h3>
              <p className="contact-role">{contact.role}</p>
              
              <div className="contact-detail">
                <Phone size={18} />
                <span>{contact.phone}</span>
              </div>
              
              <div className="contact-detail">
                <Mail size={18} />
                <span>{contact.name.toLowerCase().replace(' ', '')}@villageservices.com</span>
              </div>
            </div>
            <button className="contact-action-btn">
               <Phone size={16} /> Call Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contacts;
