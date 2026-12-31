import { company } from '../../constants/companies/CompanyConstants';

// The site has no backend: a request is an email written here and sent from the visitor's own mail app.
// The plain text comes back too, so the page can show it when no mail app opens.
export function buildEstimateRequest({ name, phone, email, address, job, details }) {
  const subject = `Estimate request: ${job}`;
  const body = [
    `Name: ${name.trim()}`,
    phone.trim() && `Phone: ${phone.trim()}`,
    email.trim() && `Email: ${email.trim()}`,
    `Job: ${job}`,
    `Job address: ${address.trim()}`,
    details.trim() && `\n${details.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
  return {
    body,
    mailto: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}
