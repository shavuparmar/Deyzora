import { companyInfo } from '../data/company.js';

const WHATSAPP_NUMBER = companyInfo.whatsapp || '919879001603';
const OFFICIAL_EMAIL = companyInfo.email || 'deyzorainfotech@gmail.com';

/**
 * Validate email address format.
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

/**
 * Validate phone number (10 to 15 digits after stripping non-digits).
 */
export function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Validate optional or required URL (http/https).
 */
export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Build a WhatsApp click-to-chat URL using encodeURIComponent().
 */
export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(
    message || 'Hello Deyzora Infotech! I would like to enquire about your services.'
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

/**
 * Build a mailto: URL using encodeURIComponent().
 */
export function buildMailtoUrl({ subject, body }) {
  const params = `subject=${encodeURIComponent(
    subject || 'Service Enquiry - Deyzora Infotech'
  )}&body=${encodeURIComponent(body || '')}`;
  return `mailto:${OFFICIAL_EMAIL}?${params}`;
}

/**
 * Generate WhatsApp message & URL for the Contact / Project Enquiry form.
 */
export function buildContactWhatsAppUrl({ name, email, phone, service, budget, description, preferredMethod }) {
  const lines = [
    'Hello Deyzora Infotech!',
    'I would like to enquire about your services.',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Service: ${service}`,
    `Budget: ${budget}`,
  ];
  if (preferredMethod) {
    lines.push(`Preferred Contact Method: ${preferredMethod}`);
  }
  lines.push(
    'Project Details:',
    description.trim(),
    'Please share more details about your services and pricing.',
    'Thank you!'
  );

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generate mailto: URL for the Contact / Project Enquiry form.
 */
export function buildContactEmailUrl({ name, email, phone, service, budget, description, preferredMethod }) {
  const subject = `${service} Enquiry - ${name.trim()}`;
  const lines = [
    'Hello Deyzora Infotech,',
    '',
    'I would like to enquire about your services. Here are my project details:',
    '',
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone / WhatsApp: ${phone.trim()}`,
    `Service Required: ${service}`,
    `Estimated Budget: ${budget}`,
  ];
  if (preferredMethod) {
    lines.push(`Preferred Contact Method: ${preferredMethod}`);
  }
  lines.push(
    '',
    'Project Description:',
    description.trim(),
    '',
    'Please share more details about your services and pricing.',
    'Thank you!'
  );

  return buildMailtoUrl({ subject, body: lines.join('\n') });
}

/**
 * Generate package-specific WhatsApp URL for pricing cards & services.
 */
export function buildPackageWhatsAppUrl({ packageName, startingPrice, category }) {
  const lines = [
    'Hello Deyzora Infotech!',
    `I am interested in your ${packageName} package.`,
    `Package: ${packageName}`,
  ];
  if (category) {
    lines.push(`Category: ${category}`);
  }
  if (startingPrice) {
    lines.push(`Starting Price: ${startingPrice}`);
  }
  lines.push('Please share the complete details.');

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generate WhatsApp URL for the Affordable Budget section.
 */
export function buildBudgetWhatsAppUrl({ name, phone = '', email, service, budget, requirements }) {
  const lines = [
    'Hello Deyzora Infotech!',
    'I would like to discuss a project within my budget.',
    `Name: ${name.trim()}`,
  ];
  if (phone && phone.trim()) {
    lines.push(`Phone: ${phone.trim()}`);
  }
  if (email && email.trim()) {
    lines.push(`Email: ${email.trim()}`);
  }
  lines.push(
    `Service Required: ${service}`,
    `Budget Range: ${budget}`,
    'Project Requirements:',
    requirements.trim(),
    'Please let me know what solution fits my budget.',
    'Thank you!'
  );

  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Generate mailto: URL for the Affordable Budget section.
 */
export function buildBudgetEmailUrl({ name, phone, email, service, budget, requirements }) {
  const subject = `Custom Budget Enquiry (${budget}) - ${name.trim()}`;
  const bodyLines = [
    'Hello Deyzora Infotech,',
    '',
    'I would like to discuss a project tailored to my budget:',
    '',
    `Name: ${name.trim()}`,
    `Phone / WhatsApp: ${phone.trim()}`,
  ];
  if (email && email.trim()) {
    bodyLines.push(`Email: ${email.trim()}`);
  }
  bodyLines.push(
    `Service Required: ${service}`,
    `Budget Range: ${budget}`,
    '',
    'Project Requirements:',
    requirements.trim(),
    '',
    'Please let me know what solution fits my budget.',
    'Thank you!'
  );

  return buildMailtoUrl({ subject, body: bodyLines.join('\n') });
}

/**
 * Generate mailto: URL for Careers job applications.
 */
export function buildCareerEmailUrl({
  fullName,
  email,
  phone,
  position,
  experience,
  skills,
  portfolioUrl,
  introduction,
  resumeFileName,
}) {
  const subject = `Job Application – ${position} – ${fullName.trim()}`;
  const body = [
    'Hello Deyzora Infotech Hiring Team,',
    '',
    `I would like to apply for the ${position} position.`,
    '',
    `Full Name: ${fullName.trim()}`,
    `Email: ${email.trim()}`,
    `Phone Number: ${phone.trim()}`,
    `Position Applying For: ${position}`,
    `Experience Level: ${experience}`,
    `Skills: ${skills.trim()}`,
    `Portfolio / LinkedIn URL: ${portfolioUrl?.trim() || 'Not provided'}`,
    `Selected Resume PDF: ${resumeFileName || 'Not selected'}`,
    '',
    'Short Introduction:',
    introduction.trim(),
    '',
    'Note: Please find my resume PDF attached to this email.',
  ].join('\n');

  return buildMailtoUrl({ subject, body });
}

/**
 * Generate WhatsApp URL for Careers job applications.
 */
export function buildCareerWhatsAppUrl({
  fullName,
  email,
  phone,
  position,
  experience,
  skills,
  portfolioUrl,
  introduction,
  resumeFileName,
}) {
  const message = [
    'Hello Deyzora Infotech!',
    `I am applying for the ${position} position.`,
    `Full Name: ${fullName.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Experience Level: ${experience}`,
    `Skills: ${skills.trim()}`,
    `Portfolio / LinkedIn: ${portfolioUrl?.trim() || 'Not provided'}`,
    resumeFileName ? `Resume PDF ready to send: ${resumeFileName}` : 'Resume PDF: Will share as a document',
    'Introduction:',
    introduction.trim(),
  ].join('\n');

  return buildWhatsAppUrl(message);
}
