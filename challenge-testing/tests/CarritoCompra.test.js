const CarritoCompra = require("../CarritoCompra");

describe("Test de la clase CarritoCompra", () => {
  it("Debe ser una clase que pueda instanciarse", () => {
    const carrito = new CarritoCompra();
    expect(carrito).toBeInstanceOf(CarritoCompra);
  });

  it("Debe inicializar con un array vacío de productos", () => {
    const carrito = new CarritoCompra();
    expect(carrito.productos).toEqual([]);
    expect(carrito.productos).toHaveLength(0);
    expect(Array.isArray(carrito.productos)).toBe(true);
  });

  it("Debe permitir agregar productos válidos al carrito", () => {
    const carrito = new CarritoCompra();
    const producto = { nombre: "Camisa", precio: 50 };
    carrito.agregarProducto(producto);

    expect(carrito.productos).toHaveLength(1);
    expect(carrito.productos[0]).toEqual(producto);
  });

  it("Debe lanzar error si el producto no es válido", () => {
    const carrito = new CarritoCompra();
    expect(() => carrito.agregarProducto("no es un objeto")).toThrow();
    expect(() => carrito.agregarProducto({ nombre: "Item" })).toThrow();
  });

  it("Debe calcular correctamente el total de los productos", () => {
    const carrito = new CarritoCompra();
    carrito.agregarProducto({ nombre: "Camisa", precio: 50 });
    carrito.agregarProducto({ nombre: "Pantalón", precio: 100 });

    const total = carrito.calcularTotal();
    expect(total).toBe(150);
  });

  it("Debe aplicar correctamente un descuento al total", () => {
    const carrito = new CarritoCompra();
    carrito.agregarProducto({ nombre: "Camisa", precio: 100 });
    carrito.agregarProducto({ nombre: "Zapatos", precio: 100 });

    const totalConDescuento = carrito.aplicarDescuento(25);
    expect(totalConDescuento).toBe(150); // 200 - 25% = 150
  });

  it("Debe lanzar error si el porcentaje de descuento es inválido", () => {
    const carrito = new CarritoCompra();
    carrito.agregarProducto({ nombre: "Camisa", precio: 100 });

    expect(() => carrito.aplicarDescuento(-10)).toThrow();
    expect(() => carrito.aplicarDescuento(150)).toThrow();
    expect(() => carrito.aplicarDescuento("50")).toThrow();
  });
});

