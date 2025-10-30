const prompt = require ("prompt-sync")()

let name = prompt("entez un nom :")
function repartier(word){
    let table = []
    for(let i = 0 ; i < word.length ; i++){
        table.push(word[i].toLowerCase());
    }
    return table
}
function reverse(word){
    let table = repartier(word);
    let rtable = []
    for(let i = table.length - 1 ; i >= 0 ; i--){
        rtable.push(table[i].toLowerCase())
    }
    return rtable
}
function compare(word) {
    let table = repartier(word);
    let rtable = reverse(word);
    let vrai = true
    for(let i = 0 ; i < table.length ; i++){
        if (table[i] != rtable[i]) {
            vrai = false
        }
    }
    return vrai
}


console.log(compare(name));








