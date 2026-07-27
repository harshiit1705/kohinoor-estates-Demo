/**
 * Generates listing copy from form data.
 *
 * This is a deterministic, template-based stub so the "AI Assist" button
 * works instantly in this frontend-only demo. To go live, replace the
 * body of `generateListingCopy` with a call to your backend, which in
 * turn calls an LLM (e.g. the Claude API) with the same `fields` object
 * as the prompt payload — the return shape below can stay identical.
 */
export function generateListingCopy(fields) {
  const {
    title = "This property",
    type = "property",
    purpose = "Buy",
    city = "",
    area = "",
    bhk = "",
    price = "",
    amenities = [],
  } = fields;

  const place = [area, city].filter(Boolean).join(", ") || "a prime location";
  const bhkLabel = bhk ? `${bhk} ` : "";
  const topAmenities = amenities.slice(0, 3).join(", ");
  const verb = purpose === "Rent" ? "available for rent" : "available for sale";

  const description = `${title} is a ${bhkLabel}${type.toLowerCase()} ${verb} in ${place}. Thoughtfully designed and finished to a premium standard, it offers a rare combination of comfort, privacy, and long-term value.${
    topAmenities ? ` Residents enjoy access to ${topAmenities}, along with round-the-clock security.` : ""
  } A limited opportunity for buyers who don't want to compromise on location or quality.`;

  const seoDescription = `${title} — ${bhkLabel}${type} ${verb.replace("available for ", "for ")} in ${place}${
    price ? ` at ${price}` : ""
  }. RERA-registered, verified listing from Kohinoor Estates.`;

  const socialCaption = `✨ Just listed: ${title}\n📍 ${place}\n🏠 ${bhkLabel}${type}${
    price ? `\n💰 ${price}` : ""
  }\n\n${topAmenities ? `Featuring ${topAmenities} and more. ` : ""}DM or tap the link to book a visit. #RealEstate #${city.replace(/\s+/g, "")}`;

  const whatsappMessage = `Hi! 👋 I wanted to share a property that might interest you:\n\n*${title}*\n📍 ${place}\n🏠 ${bhkLabel}${type}${
    price ? `\n💰 ${price}` : ""
  }\n\nWould you like more photos or to book a site visit?`;

  return { description, seoDescription, socialCaption, whatsappMessage };
}
