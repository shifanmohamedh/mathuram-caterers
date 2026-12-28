export const business = {
  name: 'Mathuram Caterers',
  phone: '8438805488',
  phoneDisplay: '84388 05488',
  whatsapp: '9677148606',
  whatsappDisplay: '96771 48606',
  instagram: 'https://www.instagram.com/mathuramcaterers/',
  street: '5/7, Mettukuppam Main Road',
  area: 'Maduravoyal, Chennai 600095',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=MATHURAM&query_place_id=ChIJTfbClzBhUjoRln1AfuAp6sI',
  lat: 13.0624144,
  lng: 80.1749347,
};

export const telHref = `tel:+91${business.phone}`;
export const waHref = (text: string) =>
  `https://wa.me/91${business.whatsapp}?text=${encodeURIComponent(text)}`;
