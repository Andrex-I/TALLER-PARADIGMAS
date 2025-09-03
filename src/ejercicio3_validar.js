// === EJERCICIO 3: VALIDACIÓN DE DATOS ===

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function validatePassword(password) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
}

function validateAge(age) {
  return age >= 18 && age <= 100;
}

function validateProduct(product) {
  return product &&
    typeof product.id === "number" &&
    typeof product.name === "string" &&
    typeof product.price === "number" &&
    typeof product.category === "string" &&
    typeof product.stock === "number";
}

console.log(validateEmail("test@gmail.com"));
console.log(validatePassword("Clave123"));
console.log(validateAge(25));
console.log(validateProduct({ id: 1, name: "Laptop", price: 3000, category: "Electrónica", stock: 10 }));
