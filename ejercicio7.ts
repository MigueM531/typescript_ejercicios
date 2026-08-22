class Persona {
    nombre: String
    ciudad: String 
    edad: Number;

}

const persona = new Persona();
persona.nombre = "Juan";
persona.ciudad = "Medellin";
persona.edad = 20;

console.log("nombre: "+persona.nombre+"\nciudad: "+persona.ciudad+"\nedad: "+persona.edad)
