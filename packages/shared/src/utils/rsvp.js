/**
 * RSVP without a backend: the guest's answer is composed into a WhatsApp or email message
 * addressed to the family. Set `rsvp.whatsapp` (country code + number, digits only) and/or
 * `rsvp.email` in an invitation's data file.
 */

export function rsvpMessage({ couple, name, guests, attending, events = [], note }) {
  const lines = [
    `RSVP for ${couple}`,
    `Name: ${name || '-'}`,
    `Attending: ${attending ? 'Yes, with joy' : 'Regretfully, no'}`,
  ];
  if (attending) lines.push(`Guests: ${guests}`);
  if (attending && events.length) lines.push(`Events: ${events.join(', ')}`);
  if (note) lines.push(`Message: ${note}`);
  return lines.join('\n');
}

export function whatsappUrl(phone, text) {
  const digits = String(phone || '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(email, subject, body) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
