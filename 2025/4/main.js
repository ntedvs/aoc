import fs from "fs"

const lines = fs
  .readFileSync("input.txt", "utf8")
  .split("\n")
  .map((l) => l.split(""))
let total = 0

for (let i = 0; i < lines.length; i++) {
  for (let j = 0; j < lines[i].length; j++) {
    if (lines[i][j] !== "@") continue

    let near = 0

    if (lines[i - 1]) {
      if (lines[i - 1][j - 1] === "@") near++
      if (lines[i - 1][j] === "@") near++
      if (lines[i - 1][j + 1] === "@") near++
    }

    if (lines[i][j - 1] === "@") near++
    if (lines[i][j + 1] === "@") near++

    if (lines[i + 1]) {
      if (lines[i + 1][j - 1] === "@") near++
      if (lines[i + 1][j] === "@") near++
      if (lines[i + 1][j + 1] === "@") near++
    }

    if (near <= 3) total++
  }
}

console.log(total)
