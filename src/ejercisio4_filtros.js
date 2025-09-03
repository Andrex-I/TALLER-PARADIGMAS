// === EJERCICIO 4: FILTROS AVANZADOS ===
const productos = [
  { id: 1, name: "Laptop", price: 999, category: "Electrónica", brand: "HP" },
  { id: 2, name: "Mouse", price: 25, category: "Electrónica", brand: "Logitech" },
  { id: 3, name: "Silla Gamer", price: 200, category: "Muebles", brand: "IKEA" },
  { id: 4, name: "Escritorio", price: 150, category: "Muebles", brand: "IKEA" },
  { id: 5, name: "Audífonos", price: 80, category: "Electrónica", brand: "Corsair" }
];


const filtrarPorRango = (min, max) => productos.filter(p => p.price >= min && p.price <= max);
console.log("Entre 100 y 1000:", filtrarPorRango(100, 1000));


const agruparPorCategoria = productos.reduce((acc, p) => {
  acc[p.category] = acc[p.category] ? [...acc[p.category], p] : [p];
  return acc;
}, {});
console.log("Agrupados:", agruparPorCategoria);


const productosMarca = productos.filter(p => p.brand === "Sony");
console.log("Marca Sony:", productosMarca);


const estadisticas = Object.entries(agruparPorCategoria).map(([categoria, items]) => {
  const total = items.reduce((acc, p) => acc + p.price, 0);
  return {
    categoria,
    cantidad: items.length,
    promedio: total / items.length,
    total
  };
});
console.log("Estadísticas:", estadisticas);
