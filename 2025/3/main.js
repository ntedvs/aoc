import fs from "fs"

const lines = fs.readFileSync("input.txt", "utf-8").split("\n")
let total = 0

for (const line of lines) {
  const charges = line.split("")

  let one = charges[0]
  let two = charges[1]

  for (const charge of charges.slice(2)) {
    let base = parseInt(one + two)
    let left = parseInt(one + charge)
    let right = parseInt(two + charge)

    if (right > base) {
      one = two
      two = charge
    }

    if (left > base) {
      two = charge
    }
  }

  total += parseInt(one + two)
}

console.log(total)
