import fs from "fs"

const lines = fs.readFileSync("input.txt", "utf8").split("\n")
const amount = 12
let total = 0

for (const line of lines) {
  const b = []
  const split = line.split("")

  for (let i = 0; i < amount; i++) {
    b[i] = { index: i, value: split[i] }
  }
  console.log(b)

  for (const charge of split.slice(amount)) {
    // for
    console.log(charge)
  }

  console.log(line)
}

console.log(total)
