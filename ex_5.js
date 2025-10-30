const prompt = require("prompt-sync")();

let entree =[1, 2, 3]
let inverse =[]


for (let i = entree.length-1 ; i >= 0 ; i--){
    inverse.push(entree[i])

}
let sortie = entree.concat(inverse)

console.log(sortie);
