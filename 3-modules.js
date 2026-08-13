//modules

const names = require('./4-modules-name');
const sayHi = require('./5-mdoule-utils')
const data = require('./6-alternative-flavor')
require('./7-mind-grenade')

console.log(data)

console.log(names)
sayHi("Azra")
sayHi(names.firstname)
sayHi(names.lastname)    