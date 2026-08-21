let student = {
	name: "Aman"
}

function getKeys(object) {
	let ans = []
	for(let item in object){
		ans.push(object[item])
	}
	return ans
}

console.log(getKeys(student))