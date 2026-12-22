// Contact details live here once, so every page stays in agreement.
export const site = {
  url: "https://village.seedfoodculturetourism.org",
  name: "Indigenous Seeds Village",
  phone: { text: "+254 712 451 777", href: "tel:+254712451777" },
  whatsapp: "254712451777",
  infoEmail: "info@seedfoodculturetourism.org",
  bookingEmail: "booking@seedfoodculturetourism.org",
  visitsEmail: "visits@seedsaverskenya.org",
  network: "https://seedsaverskenya.org",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Seed+Savers+Network+Training+and+Stay+Gilgil",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6953909604836!2d36.26753727409346!3d-0.44976953528212466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1829a149b3e5b3e5%3A0xcde1f0a37810fe6e!2sSeed%20Savers%20Network%20Training%20and%20Stay!5e0!3m2!1sen!2ske!4v1776796651256!5m2!1sen!2ske",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
