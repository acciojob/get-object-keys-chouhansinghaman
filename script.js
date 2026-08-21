let student = {
	name: "Aman"
}

function getKeys(object) {
	for(let item in object){
		return object[item]
	}
}

console.log(getKeys(student))