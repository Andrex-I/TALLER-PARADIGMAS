--> Ejercicio 1: Gestión de estudiantes (Paradigma Funcional)

Qué se implementó:
Se trabajó con un array de estudiantes aplicando los métodos funcionales de arrays:

    filter() para filtrar estudiantes de JavaScript con nota mayor a 80.

    reduce() para calcular el promedio de todas las notas.

    map() para obtener solo los nombres de los mayores de 20 años.

    reduce() para encontrar al estudiante con la nota más alta.

Por qué así:
El paradigma funcional se basa en operaciones inmutables y el uso de funciones puras. Usar filter, map y reduce permite manipular la información sin modificar el array original, lo que hace el código más legible y modular.


--> Ejercicio 2: Calculadora de productos (Paradigma Orientado a Objetos)

Qué se implementó:
Se creó una clase Product con:

Propiedades: id, name, price, category, stock.

Métodos:

    updateStock() → actualiza la cantidad en inventario.

    calculateDiscount() → aplica descuentos por categoría.

    getInfo() → devuelve información formateada del producto.

Método estático: getTotalValue(products) → calcula el valor total del inventario.

Por qué así:
El paradigma orientado a objetos permite modelar cada producto como una entidad independiente con atributos y comportamientos propios. Esto facilita la reutilización, organización y escalabilidad del código.

--> Ejercicio 3: Validación de datos (Paradigma Procedural)

Qué se implementó:
Se desarrollaron funciones sueltas y específicas:

    validateEmail(email) → verifica el formato de correo con una expresión regular.

    validatePassword(password) → evalúa la fortaleza de la contraseña (mínimo caracteres, mayúsculas, números, etc.).

    validateAge(age) → valida que sea un número válido dentro de un rango lógico.

    validateProduct(product) → revisa que un objeto producto tenga las propiedades correctas.

Por qué así:
El paradigma procedural se centra en resolver tareas paso a paso. Las funciones independientes hacen el código más simple y directo, sin necesidad de clases ni estructuras complejas.

--> Ejercicio 4: Filtros avanzados (Paradigma Funcional)

Qué se implementó:
Con un array de productos se aplicaron operaciones con métodos funcionales:

    filter() para obtener productos dentro de un rango de precio.

    reduce() para agrupar productos por categoría.

    find() para encontrar productos de una marca específica.

    reduce() y cálculos adicionales para generar estadísticas por categoría (promedio, total, cantidad).

Por qué así:
La programación funcional es ideal para trabajar con grandes colecciones de datos. Usar funciones como filter y reduce permite escribir menos código y obtener resultados más expresivos.

--> Ejercicio 5: Transformación de datos (Paradigma Funcional)

Qué se implementó:
Se transformó el array de productos aplicando:

    map() para agregar un nuevo campo priceWithTax (incluyendo 19% de IVA).

    map() para asignar un status basado en el stock (High, Medium, Low).

    reduce() para crear un resumen de inventario por categoría (valor total, cantidad de productos).

Por qué así:
El paradigma funcional facilita la transformación de colecciones sin alterar los datos originales. map y reduce permiten generar nuevas estructuras derivadas, manteniendo el código limpio y declarativo.