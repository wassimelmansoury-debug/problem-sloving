const prompt = require ("prompt-sync")();
let mot = prompt(" entrez le nom :")


let voyelles = "aeiou"
let compter = 0



function CompterVoyelle(char){

for ( let i of char.toLowerCase()){
    if (voyelles.includes(i)){
        compter++;
    }
}
return compter;


}
console.log(CompterVoyelle(mot));
