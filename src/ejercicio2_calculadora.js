// === EJERCICIO 2: CALCULADORA DE PRODUCTOS ===
class Product {
  constructor(id, name, price, category, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.stock = stock;
  }

  updateStock(quantity) {
    this.stock += quantity;
  }

  calculateDiscount(discountPercent) {
    return this.price - (this.price * discountPercent / 100);
  }

  getInfo() {
    return `${this.name} - ${this.category} - $${this.price} (Stock: ${this.stock})`;
  }

  static getTotalValue(products) {
    return products.reduce((total, p) => total + (p.price * p.stock), 0);
  }
}

// Crear 5 productos
const p1 = new Product(1, "Laptop", 3000, "Electrónica", 5);
const p2 = new Product(2, "Mouse", 50, "Electrónica", 20);
const p3 = new Product(3, "Silla Gamer", 500, "Muebles", 10);
const p4 = new Product(4, "Escritorio", 800, "Muebles", 7);
const p5 = new Product(5, "Audífonos", 200, "Electrónica", 15);

const inventario = [p1, p2, p3, p4, p5];

console.log("Valor total inventario:", Product.getTotalValue(inventario));

const aplicarDescuentoPorCategoria = (products, categoria, descuento) => {
  return products.map(p => {
    if (p.category === categoria) {
      return { ...p, precioConDescuento: p.calculateDiscount(descuento) };
    }
    return p;
  });
};

console.log("Descuento en Electrónica:", aplicarDescuentoPorCategoria(inventario, "Electrónica", 10));
