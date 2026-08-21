let student = {
	name: "Aman",
    age: 12
}

function getKeys(object) {
	for(let item in object){
		console.log(object[item])
	}
}

getKeys(student)