let entree = [1, 2, 2, 3, 4, 4, 5];

let table = [];
for (let i = 0; i < entree.length; i++) {  
    if (!table.includes(entree[i])) {
        table.push(entree[i]);
    }
}

console.log(table)