let student = {
	name: "Aman"
}

function getKeys(object) {
	for(let item in object){
		return item
	}
}

console.log(getKeys(student))