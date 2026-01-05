class CarritoCompra {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    if (
      typeof producto !== "object" ||
      !producto.nombre ||
      typeof producto.precio !== "number"
    ) {
      throw new Error("Producto inválido");
    }
    this.productos.push(producto);
  }

  calcularTotal() {
    return this.productos.reduce((total, p) => total + p.precio, 0);
  }

  aplicarDescuento(porcentaje) {
    if (typeof porcentaje !== "number" || porcentaje < 0 || porcentaje > 100) {
      throw new Error("Porcentaje inválido");
    }
    const total = this.calcularTotal();
    const descuento = total * (porcentaje / 100);
    return total - descuento;
  }
}

module.exports = CarritoCompra;
