/**
 * Map helpers. A venue looks like:
 * { name: 'ITC Grand Chola', address: '63 Mount Road, Guindy, Chennai 600032', lat: 13.0108, lng: 80.2206 }
 * lat/lng are optional; without them the name + address is used as the search query.
 */

const destination = (venue) =>
  venue.lat != null && venue.lng != null ? `${venue.lat},${venue.lng}` : `${venue.name}, ${venue.address}`;

export const fullAddress = (venue) => `${venue.name}, ${venue.address}`;

export function googleMapsDirections(venue) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination(venue))}`;
}

export function googleMapsSearch(venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(venue))}`;
}

export function appleMapsDirections(venue) {
  const params = new URLSearchParams({ daddr: destination(venue), q: venue.name });
  return `https://maps.apple.com/?${params.toString()}`;
}

/** Key-less Google Maps embed for an <iframe>. */
export function googleMapsEmbed(venue, zoom = 15) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress(venue))}&z=${zoom}&output=embed`;
}
