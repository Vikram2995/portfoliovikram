import { socialName } from "../../config/socials";

/** Name, phone, email and the first social link from the profile. Empty ones are left out. */
function ContactDetails({ profile }) {
  const [social] = profile.socials;
  const details = [
    { label: "Name", value: profile.fullName },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    social && { label: social.platform, value: socialName(social.url), href: social.url, target: "_blank", rel: "noopener noreferrer" },
  ].filter((detail) => detail?.value);

  return (
    <dl className="details">
      {details.map(({ label, value, ...link }) => (
        <div key={label}>
          <dt>{label}:</dt>
          <dd>{link.href ? <a {...link}>{value}</a> : value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default ContactDetails;
