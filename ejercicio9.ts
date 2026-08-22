class Producto{
    nombre: string;
    precio: number;

    public constructor(nombre: string, precio: number) {
        this.nombre = nombre;
        this.precio = precio;
  }
}

const producto1 = new Producto("camiseta", 30000);
const producto2 = new Producto("pantalon", 40000);
const producto3 = new Producto("billetera", 80000);

const lista_productos: Producto[] = [producto1, producto2, producto3]

function mayorPrecio(lista_productos: Producto[]){
    if (lista_productos.length == 0) return null;

    let producto_mayor: Producto = lista_productos[0];
    for (const producto of lista_productos){
        if (producto.precio > producto_mayor.precio){
            producto_mayor = producto
        }
    }
    return producto_mayor;
}

const resultado = mayorPrecio(lista_productos);
console.log(resultado)