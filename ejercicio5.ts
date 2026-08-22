const numeros: number[] = [1,5,2,6]

let suma: number = 0
let cont: number = 0
for (const num of numeros){
    cont += 1
    suma += num;
}

var promedio: number = suma / cont

console.log(promedio);