export const studio = {
  name: "Anantivo Studio",
  whatsapp: "919884127735",
  whatsappMessage:
    "Hello Anantivo Studio! I would like to discuss a website for my business.",
};
export function whatsappUrl(message = studio.whatsappMessage) {
  return `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(message)}`;
}
