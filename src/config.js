export const studio = {
  name: "Anantivo Studio",
  whatsapp: "", // Add the business number here when ready; blank hides WhatsApp.
  email: "anantivostudio@gmail.com",
  instagram: "anantivostudio",
  whatsappMessage:
    "Hello Anantivo Studio! I would like to discuss a website for my business.",
};
export function whatsappUrl(message = studio.whatsappMessage) {
  if (!studio.whatsapp) return null;
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(message)}`;
}
