// Connor Anslow
// 4/24/26
// EVIDENCE: JS Functions

function promptWidth() {
	const width = window.prompt("How wide is the base of the triangle, in feet?");
	return parseFloat(width);
}

function promptHeight() {
	const height = window.prompt("How tall is the triangle, in feet?");
	return parseFloat(height);
}

function calcArea(width, height) {
	return (width * height) / 2;
}

const width = promptWidth();
const height = promptHeight();
const area = calcArea(width, height);

alert(`If the base is ${width}, and the heigth is ${height}, then the area is ${area}.`);