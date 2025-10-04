# Javascript

- It is a scripting language of the web
- It is a loosely typed langauge. Hence easy to learn.

# Variables in Javascript

- In order to store data in computer memory.
- We have to create variables.
- In javascript we can create variables using keywords
  like let, var, const
- var keyword: Public Variables
- let keyword: Private Variables
- const keyword: Immutable Variables

# Example One

```javascript
// <keyword> <variable-name> = <value>
var fullName = "Saloni Anil Tikone"; // Public Variable
// camelCase

// Block Scope = {}
{
  let panCard = "AVCCX667E";
}

// Immutable Variable
const DB_URL = "amazon.database.in";

function displayInfo() {
  // local variable inside the function
  let mobileNo = 9988776655;
  console.log(`Full Name is: ${fullName}`);
  console.log(panCard);
}

console.log("mobile no", mobileNo);
displayInfo();
```

# When to use Var Keyword variable

- When you want your variable
  to have Public Access.
- That means anyone can access the data
  in that variable

# When to use Let keyword variable

- When you want your data to be private.
- And dont want to give public access of the data.

# When to use Const keyword variable

- When you want to create Immutable Data.
- That is the value cannot change once the application starts.

# Javascript Calculator with HTML and Javascript

```javascript
var result = 0; // public variable
function addition() {
  console.log("addition called");
  const numberOne = document.getElementById("numberOne").value; // immutable
  const numberTwo = document.getElementById("numberTwo").value; // immutable
  result = parseInt(numberOne) + parseInt(numberTwo); // addition of 2 nos

  // Adding a H3 Tag dynamically to the HTML
  document.getElementById("result").innerHTML = `<h3> Result is ${result}</h3>`;
}
```

# Function Syntax

```javascript
function <function-name>(){

        // your code
}

```

# Summary:

- Three types of variables - var, let, const
- Function - reusuable piece of code or operation.
  Example: payment processing, getting initials of a person
