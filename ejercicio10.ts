class Producto{
    nombre: string;
    precio: number;
    cantidad: number;

    public constructor(nombre: string, precio: number, cantidad: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad
  }
}

const producto1 = new Producto("camiseta", 30000, 4);
const producto2 = new Producto("pantalon", 40000, 3);
const producto3 = new Producto("billetera", 80000, 5);

const lista_productos: Producto[] = [producto1, producto2, producto3]

function calcularValorInventario(productos: Producto[]): number {
    
    let total = 0;
    for (const producto of productos){
        total += producto.precio * producto.cantidad;
    }
    return total;
}

const totalInventario = calcularValorInventario(lista_productos);
console.log("Valor Inventario: $" + totalInventario);