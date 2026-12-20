// Tarifas provisionales en pesos colombianos; actualizar cuando se confirme la logística.
export const shippingRates: Record<string, number> = {
  Bogotá: 15000,
  Medellín: 25000,
  Cali: 25000,
  Bucaramanga: 25000,
  Pereira: 25000,
  Barranquilla: 28000,
  Cartagena: 28000,
  Cúcuta: 28000,
};

export const formatCOP = (value: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value);
