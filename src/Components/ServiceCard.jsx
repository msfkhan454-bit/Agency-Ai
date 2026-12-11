import React from "react";

const ServiceCard = ({ service }) => {
  const icons = {
    advertising: <><path d="m3 11 18-5v12L3 14v-3Z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /><path d="M6 15.5 5 20h4l2-4" /></>,
    marketing: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /><path d="M15 9h4v4" /></>,
    copywriting: <><path d="m18 2 4 4" /><path d="M7 13 3 17v4h4l4-4" /><path d="m14 6 4 4" /><path d="m7 13 7-7 4 4-7 7" /></>,
    social: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" /></>,
  };

  return (
    <article className="service-card">
      <div className="service-card-inner">
        <span className="service-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {icons[service.icon]}
          </svg>
        </span>
        <div className="flex-1">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
