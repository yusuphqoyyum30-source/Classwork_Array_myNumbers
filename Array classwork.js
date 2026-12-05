const myNumbers = [10, 15, 20, 25, 30, 35, 40, 45, 50]
console.log(myNumbers[0], myNumbers.at(- 1))
myNumbers.push(55)
myNumbers.shift()
myNumbers.unshift(5)
myNumbers.forEach(n => console.log(n * 3))
const double = myNumbers.map(n => n * 2)
console.log(double)
const above25 = myNumbers.filter(n => n > 25)
console.log(above25)

const above30 = myNumbers.find(n => n > 30)
console.log(above30)

const above30Index = myNumbers.findIndex(n => n > 30)
console.log(above30Index)

console.log(myNumbers)