// INNER AND OUTER FUNCTIONS
// as we saw with classes, we can use functions/methods inside of another functions to access variables inside of the outer function. By creating one function with local variable(s), and then adding another function inside of it, both functions will have access to the outer function's variable(s), but they will not be accessible outside of the function
// as your book shows, a common use for inner and outer functions is array filtering. Let's write a function that accepts an array of numbers and returns only those that are greater than 100 (we will then display those to the screen in the first section on the page)
// we can create the array here
let numbers = [];

// and the inner and outer functions here
// TO DO
function getGreaterThanHundreds(array){
	 // our inner function will deterine which numbers are greater than 100
	function isGreaterThanHundred(number){
		return number > 100;
	}
	//our outer function will use the inner function to filter the array and will return the array, containing ony the values that are greater than 100.
	return array.filter(isGreaterThanHundred);
}

// this function will accept the user input on button click in the first section, adding new numbers to the array, until the user clicks on the done button, which will then call the filter method on the array, and will display the numbers that are greater than 100 to the page below the form
function innerOuterInput(e){
	// prevent default form submission
	e.preventDefault();
	
	// get the form input
	let numInput = document.getElementById("inOutNum");
	
	// get the error message span
	let errorSpan = document.querySelector("#innerOuter .message");
	
	// the paragraph where we'll display output
	let outputP = document.getElementById("inOutOutput");
	
	// an empty string for building output
	let output = "";
	
	// regular expressions for the number
	let numRegex = /^[0-9]{1,}$/;
	
	//clear out any previous output and error displays before new validation/output
	numInput.classList.remove("errorInput");
	errorSpan.classList.remove("error");
	outputP.innerHTML = "";
	
	// validate the number input (make sure it isn't blank)
	if(numInput.value === "" || !numRegex.test(parseFloat(numInput.value))){
		numInput.classList.add("errorInput");
		errorSpan.classList.add("error");
	}else{
		// parse the value into a number and store in a variable
		let num = parseFloat(numInput.value);
		
		// add the number to the array
		numbers.push(num);
		
		// display the numbers array on the page after each number is added to it
		output = "The Current Numbers: [ ";
		for(let number of numbers){
			output += "\t" + number;
		}
		output += "  ]";
		
		// add the output string to the paragraph on the page
		outputP.innerHTML = output;
		
		// reset the form/prepare for more input
		numInput.value = "";
	}
}

// this function is called when the done button is clicked. It ensures that there are numbers in the array, then calls the outer function and uses the return value to display output on the page
function filterNumbers(e){
	// prevent default form submission
	e.preventDefault();
	
	// the place on the page where we'll display output
	let outputP = document.getElementById("inOutOutput");
	
	// empty string to build output
	let output = "";
	
	// check for some numbers in the array, display a message if it's empty
	if(numbers.length == 0){
		output = "There are not any numbers in the array";
	}else{
		// display the original numbers in the array to the user
		output = "The Original Numbers: [ ";
		for(let number of numbers){
			output += "\t" + number;
		}
		output += "  ]<br><br>The Numbers that are Greater than 100: [ ";
		
		// call the filter function on the array, store the result in a variable
		// TO DO
		let newNumbers= getGreaterThanHundreds(numbers);
		
		// add the new array to the output string
		for(let number of newNumbers){
			output += "\t" + number;
		}
		output += "  ]";
	}
	// add the string of output to the page
	outputP.innerHTML = output;
}

// let's look at one more example, but for this one we'll just log our results to the console
// You can also allow both the inner and outer functions to accept parameters, and can call the functions in different ways. This example is from MDN
// TO DO
function outerFunction(outerParam){
	function innerFunction(innerParam){
		return outerParam + innerParam;
	}
	return innerFunction;
}

// all that does is add two numbers together, but there are some interesting ways we can use it
// If we call that outer function with one argument and store it in a variable, what it actually does is returns a function that will add that number to whatever number we give it when we call it again. Let's try that out
// TO DO // now we can call addFive and pass it different values to add five to
let addFive = outerFunction(5);

// let's try adding five to ten
// TO DO
console.log('addFive(10):', addFive(10));

// go ahead and add call it and pass in some other number
// TO DO
console.log('addFive(20):', addFive(20));
// what we did was sort of create a call to that outer function that will always send it an argument of 5, that we can call and give it some second argument that it will pass to the inner function and add to five
// we can also just call the outer function, but send two parameters, inside of separate pairs of parentheses
// TO DO // we should see it add 3 and 7 together to show a result of 10 in the console
console.log('outerFunction(3)(7):', outerFunction(3)(7));

// ---------------------------------------------------------
// SCOPE
// for this topic, the work is done by JavaScript behind the scenes, so we can't really "see" the scope object or the scope chain, but I wanted to include this information for you, because understanding scope is important for understanding how inner and outer functions work, as well as how we can use closures in the language.


// ---------------------------------------------------------
// CLOSURES
// rather than calling the inner function from the outer function, we can return the inner function, which has access to the outer function's variables, and those variables are not cleaned up/garbage collected, which means that we can continue to access them with the closure, but without having to make them global
// this is a way that we can create private variables in JavaScript
// you can read more detail about closures from Wes Bos: https://wesbos.com/javascript/03-the-tricky-bits/closures

// let's create a closure to create a private variable that will track the number of times the user plays our Snake Eyes game. They are limited to playing ten times in a row, and after that, the game should display a message to them that they have played the maximum number of times (CodePen refreshes the page frequently as we type, so this will likely reset on us, but will can still see the functionality)

// create the closure first
// TO DO
function createGametTracker(){
	//this will be a private variable that will track the number of times the game has been played
	let timesPlayed = 0;
	
	// the inner function will increment the timesPlayed variable each time the outer function is called
	return function count(){
		//increment the number of times the game has been played
		timesPlayed++;
		// return timesPlayed
		return timesPlayed;
	}
}

// let's create our game tracker now so we can use it in our function (if we create it inside of the function, a new one would be created every time it was called, defeating the purpose of the counter/closure)
// TO DO
let snakeEyesTracker = createGametTracker();

// we're going to need a random number generator function (this one is from the zyBook, there are more on MDN)
// Return a random number between min and max (inclusive).
function getRandomNumber(min, max) {
   return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Snake Eyes
// Snake eyes is a dice game where if you roll two ones, you win. We're going to use a random number generator to generate two numbers between 1 and 6 (that include 1 and 6) and if they both are 1, we'll tell the user they win, if they aren't both one, the user doesn't win and we tell them to try again
// we'll use the createGameTracker closure above to determine how many times the user has played the game today before we play. If they have played less than ten times, we will play the game normally, but if they have played more than ten times, we will tell the user that they have reached their limit of plays
function snakeEyes(){
	//get the two spans where we'll display the numbers, and the one for the message
  let dieDisplay1 = document.getElementById("random1");
  let dieDisplay2 = document.getElementById("random2");
  let gameMessage = document.getElementById("snakeEyesMsg");

	// check to see how many times the game has been played today before we play again, if it's less than ten, we play, if it's not, tell the user that they have reached their limit of plays for the day and should come back tomorrow to play again
	let timesPlayed = snakeEyesTracker(); // TO DO
	
	if(timesPlayed > 10){
		gameMessage.innerHTML = "You have reached your limit of plays (10).";
		dieDisplay1.innerHTML = "";
		dieDisplay2.innerHTML = "";
	}else{
		//generate two random numbers between 1 and six (like rolling dice)
		let die1 = getRandomNumber(1, 6);
		let die2 = getRandomNumber(1, 6);

		//display those numbers to the screen
		dieDisplay1.innerHTML = die1;
		dieDisplay2.innerHTML = die2;

		//see if they match, then display winning message
		if(die1 === 1 && die2 === 1){
			gameMessage.innerHTML = `Snake Eyes! You Win!<br>You have played the game ${timesPlayed} time(s) today`;
		}else{
			gameMessage.innerHTML = `You Lose. Try Again.<br>You have played the game ${timesPlayed} time(s) today`;
		}
	}
}


// ---------------------------------------------------------
// EVENT LISTENERS
document.getElementById("inOutSubmit").addEventListener("click", innerOuterInput);
document.getElementById("done").addEventListener("click", filterNumbers);
//for snake eyes
document.getElementById("gamePlay").addEventListener("click", snakeEyes);