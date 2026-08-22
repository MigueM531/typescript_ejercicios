interface Materia {
    nombre: string;
    nota: number;
}

class Estudiante {
    nombre: string;
    semestre: number;
    materias: Materia[];

    constructor(nombre: string, semestre: number, materias: Materia[]) {
        this.nombre = nombre;
        this.semestre = semestre;
        this.materias = materias;
    }
}

const estudiantes: Estudiante[] = [
    new Estudiante("Ana", 4, [
        { nombre: "Cálculo", nota: 4.5 },
        { nombre: "Electronica", nota: 3.8 }
    ]),
    new Estudiante("Carlos", 2, [
        { nombre: "Desarrollo Web", nota: 5.0 },
        { nombre: "Estructuras de Datos", nota: 4.2 }
    ])
];

function calcularPromedioEstudiante(estudiante: Estudiante): number {
    
    if (estudiante.materias.length === 0) return 0;
    let sumaNotas = 0;
    for (const materia of estudiante.materias){
        sumaNotas += materia.nota;
    }

    return sumaNotas / estudiante.materias.length;
}


function calcularPromedioGeneral(listaEstudiantes: Estudiante[]): number {
    if (listaEstudiantes.length === 0) return 0;

    let sumaPromedios = 0;
    for (const estudiante of listaEstudiantes){
        sumaPromedios += calcularPromedioEstudiante(estudiante);
    }

    return sumaPromedios / listaEstudiantes.length;
}


for (const est of estudiantes){
    const promedio = calcularPromedioEstudiante(est);
    console.log(`${est.nombre}: ${promedio}`);
}

console.log(`Promedio general: ${calcularPromedioGeneral(estudiantes)}`);