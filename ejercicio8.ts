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

for (const producto of lista_productos){
    console.log("nombre: ",producto.nombre);
    console.log("precio: $",producto.precio);
    console.log("----------------------------");

}
