const prompt = require("prompt-sync")();


let n = Number (prompt("entrez le numero :"))

function FizzBuzz(number) {
  if (number <= 0) 
    return

  if (number % 3 == 0 && number % 5 == 0)
    console.log(number + ": TechLead")
  else if (number % 3 == 0)
    console.log(number + ": Tech")
  else if (number % 5 == 0)
    console.log(number + ": Lead")
  else
    console.log(number)

   FizzBuzz(number - 1)
}

FizzBuzz(n);