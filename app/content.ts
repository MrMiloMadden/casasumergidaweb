export const galleryItems = [
  { src: "/1.jpg", alt: "Ilustración Monstera y estrellas", caption: "Monstera y estrellas" },
  { src: "/2.jpg", alt: "Ilustración Sueños acuáticos", caption: "Sueños acuáticos" },
  { src: "/8.jpeg", alt: "Portada del libro Jardín sumergido", caption: "Jardín sumergido" },
];

export const book = { title: "La Casa Sumergida", author: "Larea Vanegas", price: "$160.000 COP", topics: ["Surrealismo", "Naturaleza", "Introspección", "Feminidad", "Sueños"] } as const;

// Número comercial en formato internacional, solo dígitos.
export const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
export const whatsappUrl = whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola, me interesa comprar La Casa Sumergida. ¿Está disponible?")}` : null;
