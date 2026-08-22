class Persona {
    nombre: string;
    ciudad: string;
    edad: number;

    public constructor(nombre: string, ciudad: string, edad: number) {
        this.nombre = nombre
        this.ciudad = ciudad
        this.edad = edad;
  }

}

const persona = new Persona("Juan", "Medellin", 20);

console.log("nombre: "+persona.nombre+"\nciudad: "+persona.ciudad+"\nedad: "+persona.edad)
