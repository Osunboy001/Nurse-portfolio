import React from "react";


const PHONE_NUMBER = "+2348078463532";
const MESSAGE = "Hi, I saw your portfolio and would like to discuss a job opportunity with you.";

export default function WhatsAppButton() {
  const link = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={styles.button}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <svg viewBox="0 0 32 32" width="30" height="30" fill="white">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.65.86 5.1 2.32 7.09L4.6 27.4l5.47-1.7A11.94 11.94 0 0 0 16.001 27C22.628 27 28 21.627 28 15S22.628 3 16.001 3zm0 21.8a9.75 9.75 0 0 1-4.98-1.37l-.36-.21-3.25 1.01 1.03-3.17-.23-.33A9.76 9.76 0 1 1 25.76 15 9.77 9.77 0 0 1 16 24.8zm5.36-7.32c-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.15-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.44-1.71-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.58-.9-2.16-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.29-1.02 1-1.02 2.44s1.05 2.83 1.19 3.03c.15.2 2.07 3.16 5.02 4.43.7.3 1.25.48 1.68.61.7.22 1.34.19 1.84.12.56-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.19-.56-.34z" />
      </svg>
    </a>
  );
}

const styles = {
  button: {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    backgroundColor: "#25D366",
    width: "58px",
    height: "58px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.25)",
    zIndex: 1000,
    textDecoration: "none",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
};