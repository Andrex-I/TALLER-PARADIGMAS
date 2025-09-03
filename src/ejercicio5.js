// === EJERCICIO 5: TRANSFORMACIÓN DE DATOS ===
const productos = [
  { id: 1, name: "Laptop", price: 999, category: "Electrónica", brand: "HP" },
  { id: 2, name: "Mouse", price: 25, category: "Electrónica", brand: "Logitech" },
  { id: 3, name: "Silla Gamer", price: 200, category: "Muebles", brand: "IKEA" },
  { id: 4, name: "Escritorio", price: 150, category: "Muebles", brand: "IKEA" },
  { id: 5, name: "Audífonos", price: 80, category: "Electrónica", brand: "Corsair" }
];

const conIVA = productos.map(p => ({
  ...p,
  priceWithTax: p.price * 1.19
}));

const conStatus = conIVA.map(p => ({
  ...p,
  status: p.stock > 15 ? "High" : p.stock > 5 ? "Medium" : "Low"
}));

console.log("Productos transformados:", conStatus);

const resumen = conStatus.reduce((acc, p) => {
  if (!acc[p.category]) {
    acc[p.category] = { totalProductos: 0, valorTotal: 0 };
  }
  acc[p.category].totalProductos += p.stock;
  acc[p.category].valorTotal += p.priceWithTax * p.stock;
  return acc;
}, {});

console.log("Resumen inventario:", resumen);
