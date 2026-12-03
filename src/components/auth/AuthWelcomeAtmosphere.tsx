const particles = [
  { left: "12%", top: "26%", delay: "-1.4s", duration: "8.2s" },
  { left: "24%", top: "71%", delay: "-5.1s", duration: "10.5s" },
  { left: "38%", top: "18%", delay: "-3.2s", duration: "9.1s" },
  { left: "56%", top: "78%", delay: "-6.7s", duration: "11s" },
  { left: "69%", top: "33%", delay: "-2.5s", duration: "8.8s" },
  { left: "82%", top: "65%", delay: "-4.4s", duration: "10.2s" },
  { left: "91%", top: "22%", delay: "-7.3s", duration: "9.6s" },
  { left: "45%", top: "52%", delay: "-8s", duration: "11.4s" },
];

function AuthWelcomeAtmosphere() {
  return (
    <div className="auth-atmosphere" aria-hidden="true">
      <div className="auth-atmosphere__gradient" />
      <div className="auth-atmosphere__glow" />
      <div className="auth-atmosphere__rings">
        <span className="auth-atmosphere__ring auth-atmosphere__ring--one" />
        <span className="auth-atmosphere__ring auth-atmosphere__ring--two" />
      </div>
      <div className="auth-atmosphere__particles">
        {particles.map((particle, index) => (
          <span
            key={index}
            className="auth-atmosphere__particle"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default AuthWelcomeAtmosphere;
