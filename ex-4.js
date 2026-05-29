function Carrito() {
  this.productos = [];
  this.total = 0;

  this.agregarProducto = function (nombre, precio) {
    this.productos.push(nombre);
    this.total += precio;
  };

  this.calcularDescuento = function () {
    let totalFinal = this.total;

    if (this.total > 100) {
      totalFinal = this.total * 0.9; 
      console.log(`descuento del 10% aplicado total: ${totalFinal}$`);
    } else if (this.total > 50) {
      totalFinal = this.total * 0.95;
      console.log(`descuento del 5% aplicado total: ${totalFinal}$`);
    } else {
      console.log(`no hay descuento aplicado total: ${totalFinal}$`);
    }
  };
}

const carrito = new Carrito();

carrito.agregarProducto("fifa26", 40);
carrito.agregarProducto("control xbox", 50);
carrito.calcularDescuento();