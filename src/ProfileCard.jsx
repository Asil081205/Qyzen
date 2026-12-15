import React, { useRef } from "react";

export default function ProfileCard({
  name,
  title,
  handle,
  status = "Leadership",
  contactText = "Contact",
  avatarUrl,
  iconUrl,
  holo = 0,
  glare = 0.15,
  tiltStrength = 5,
  parallax = 3,
  radius = 16,
  enableTilt = true,
  intro = true,
  showUserInfo = true,
  showContact = true,
  showStatus = true,
  showHandle = true,
  enableMobileTilt = false,
  theme = "dark",
  onContactClick,
}) {
  const cardRef = useRef(null);

  function updateTilt(event) {
    const card = cardRef.current;
    if (!card || !enableTilt || (!enableMobileTilt && event.pointerType === "touch")) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty("--rotate-x", `${(0.5 - y) * tiltStrength}deg`);
    card.style.setProperty("--rotate-y", `${(x - 0.5) * tiltStrength}deg`);
    card.style.setProperty("--pointer-x", `${x * 100}%`);
    card.style.setProperty("--pointer-y", `${y * 100}%`);
  }

  function resetTilt() {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--rotate-x", "0deg");
    cardRef.current.style.setProperty("--rotate-y", "0deg");
    cardRef.current.style.setProperty("--pointer-x", "50%");
    cardRef.current.style.setProperty("--pointer-y", "50%");
  }

  return (
    <article
      className={`profile-card profile-card--${theme}${intro ? " profile-card--intro" : ""}`}
      ref={cardRef}
      style={{ "--card-radius": `${radius}px`, "--glare-opacity": glare, "--holo-opacity": holo, "--parallax": `${parallax}px` }}
      onPointerMove={updateTilt}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <div className="profile-card__art" aria-hidden="true">
        {iconUrl ? <img src={iconUrl} alt="" /> : <span>Q</span>}
      </div>
      <div className="profile-card__portrait">
        <img src={avatarUrl} alt={`${name}, ${title}`} loading="lazy" />
        {showStatus && <span className="profile-card__status"><i />{status}</span>}
      </div>
      {showUserInfo && (
        <div className="profile-card__info">
          <div>
            <p className="eyebrow">{title}</p>
            <h2>{name}</h2>
            {showHandle && <p className="profile-card__handle">@{handle}</p>}
          </div>
          {showContact && (
            <button type="button" className="button button--light button--small" onClick={onContactClick}>
              {contactText}<span aria-hidden="true"> ↗</span>
            </button>
          )}
        </div>
      )}
    </article>
  );
}
