// The data notice shown under every form (DPDP Act notice: what we collect, why,
// how to withdraw, and where to complain). variant="job" is for job applications.
const LINK = { color: "inherit", textDecoration: "underline" };

export function ConsentNote({ style, dark = false, variant = "enquiry" }) {
  const job = variant === "job";
  return (
    <p style={{ margin: "8px 0 0", fontFamily: "var(--font-body)", fontSize: 13, lineHeight: 1.5, textAlign: "left", color: dark ? "var(--navy-300)" : "var(--ink-400)", ...style }}>
      {job
        ? "We use your details and resume link only to consider you for work with us and to contact you about it."
        : "We collect your name, phone, email and what you write here to answer your enquiry, prepare a quote and contact you about it by phone, SMS, RCS, WhatsApp or email. We also record the page you came from. We never sell your details."}{" "}
      To withdraw consent, or to see, correct or delete your data, use{" "}
      <a href="/privacy#your-data-choices" style={LINK}>Your data choices</a>. You can also complain to the Data Protection Board of India. See our{" "}
      <a href="/privacy" style={LINK}>Privacy Policy</a>
      {job ? "." : <> and <a href="/terms" style={LINK}>Terms</a>.</>}
    </p>
  );
}
