const prompt = require("prompt-sync")();



let n = Number(prompt("entrez le numero :"))


function recrisive(number){ 
    if ( number <= 2)
        return number

        return recrisive(number - 1) + recrisive(number - 2)

}
console.log(recrisive(n));




