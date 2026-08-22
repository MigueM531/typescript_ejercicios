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
        { nombre: "Cálculo", nota: 3.5 },
        { nombre: "Electronica", nota: 3.3 }
    ]),
    new Estudiante("Carlos", 2, [
        { nombre: "Desarrollo Web", nota: 5.0 },
        { nombre: "Estructuras de Datos", nota: 4.2 }
    ])
];

function imprimirEstudiantes(listaEstudiantes: Estudiante[]) {
    for (const estudiante of listaEstudiantes) {
        if (estudiante.materias.length === 0) continue;

        let sumaNotas = 0;
        for (const materia of estudiante.materias) {
            sumaNotas += materia.nota;
        }

        const promedio = sumaNotas / estudiante.materias.length;

        if (promedio > 3.5) {
            console.log(estudiante.nombre);
        }
    }
}

imprimirEstudiantes(estudiantes);