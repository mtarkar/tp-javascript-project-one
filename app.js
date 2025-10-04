
var result = 0; // public variable 
function addition() {

    console.log('addition called')
    const numberOne = document.getElementById('numberOne').value; // immutable
    const numberTwo = document.getElementById('numberTwo').value; // immutable 
    result = parseInt(numberOne) + parseInt(numberTwo); // addition of 2 nos 

    // Adding a H3 Tag dynamically to the HTML
    document.getElementById('result').innerHTML = `<h3> Result is ${result}</h3>`


}







