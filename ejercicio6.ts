const numeros: number[] = [100,50,22,60]
const mayores: number[] = []

for (const num of numeros){
    if (num > 50){
        mayores.push(num);
    }
}

console.log(mayores);