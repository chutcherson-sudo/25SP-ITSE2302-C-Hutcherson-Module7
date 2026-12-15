/*The const keyword was introduced in ES6 (2015)
Variables defined with const cannot be Redeclared
Variables defined with const cannot be Reassigned
Variables defined with const have Block Scope*/
// JavaScript const variables must be assigned a value when they are declared:

// CONSTANT: these never change
const form = document.getElementById("f");
const summary = document.getElementById("summary");
const SHIPPING = 8;

// VARIABLE (let): the total changes, so we use let
/*The let keyword was introduced in ES6 (2015)
Variables declared with let have Block Scope
Variables declared with let must be Declared before use
Variables declared with let cannot be Redeclared in the same scope*/
let total = 0;

// EVENT LISTENER: runs when the Place order button is clicked
/*Functions are reusable code blocks designed for particular tasks
Functions are executed when they are called or invoked
Functions are fundamental in all programming languages*/

// The preventDefault() method cancels the event if it is cancelable, meaning that the default action that belongs to the event will not occur.
form.addEventListener("submit", function (e) {
  e.preventDefault();
  /*In JavaScript, a Boolean is a primitive data type that can only have one of two values:true or false
The Boolean value of an expression is the basis for all JavaScript comparisons and conditions.*/
  // BOOLEAN: true means no errors so far
  let ok = true;
  /*An Array is an object type designed for storing data collections.
Key characteristics of JavaScript arrays are:
Elements: An array is a list of values, known as elements.
Ordered: Array elements are ordered based on their index.
Zero indexed: The first element is at index 0, the second at index 1, and so on. Dynamic size: Arrays can grow or shrink as elements are added or removed. Heterogeneous: Arrays can store elements of different data types (numbers, strings, objects and other arrays).*/

  // ARRAY: a list that holds each line of the summary
  let lines = [];
  /*How to Handle JavaScript ErrorsThe try statement allows you to define a block of code to be tested for errors while it is being executed.The catch statement allows you to define a block of code to be executed, if an error occurs in the try block.The JavaScript statements try and catch come in pairs:*/
  // TRY:says run this code, and if there is a problem, jump to catch
  try {
    let shirtPrice = 0;
    let shirtName = "";
    let shirts = document.getElementsByName("shirt");

    //The for statement creates a loop with 3 optional expressions:

    // LOOP: check each shirt button to see which one is selected
    for (let i = 0; i < shirts.length; i++) {
      if (shirts[i].checked) {
        shirtPrice = Number(shirts[i].value);

        /*Based on a condition, switch selects one or more code blocks to be executed. switch executes the code blocks that match an expression. switch is often used as a more readable alternative to many if...else if...else statements, especially when dealing with multiple possible values.*/

        // SWITCH: pick the shirt name based on its price
        switch (shirts[i].value) {
          case "12":
            shirtName = "Classic tee";
            break;
          case "18":
            shirtName = "Premium tee";
            break;
        }
      }
    }
    /*The easiest way to find an HTML element in the DOM, is by using the element id.This example finds the element with id="intro":*/
    let qty = Number(document.getElementById("qty").value);

    //Use the JavaScript if statement to execute a block of code when a condition is true.
    // IF STATEMENT: make sure a shirt was chosen
    if (shirtPrice == 0) {
      /*The throw statement allows you to create a custom error.Technically you can throw an exception (throw an error).The exception can be a JavaScript String, a Number, a Boolean or an Object:*/
      // THROW: send an error message to the catch block
      throw "Please choose a shirt.";
    }
    if (qty < 1 || qty > 500) {
      throw "Quantity must be between 1 and 500.";
    }
    //Arithmetic operators perform arithmetic on numbers (literals or variables).
    // The push() method returns the new array length:

    // toFixed() returns a string, with the number written with a specified number of decimals:

    // ARITHMETIC OPERATOR (*): price times quantity
    total = shirtPrice * qty;
    lines.push(qty + " x " + shirtName + ": $" + total.toFixed(2));

    let extras = document.getElementsByName("extra");
    // LOOP: go through each extra checkbox
    for (let i = 0; i < extras.length; i++) {
      if (extras[i].checked) {
        let extraPrice = Number(extras[i].value);
        let extraName = "";

        if (extras[i].value == "45") {
          extraName = "Design service";
        } else if (extras[i].value == "15") {
          extraName = "Rush production";
        } else {
          extraName = "Gift packaging";
        }

        // ARITHMETIC OPERATOR (+): add the extra to the total
        total = total + extraPrice;
        lines.push(extraName + ": $" + extraPrice.toFixed(2));
      }
    }
    //Use the else statement to specify a block of code to be executed if a condition is false.

    // IF / ELSE: discount for 24 or more shirts, otherwise shipping
    if (qty >= 24) {
      // ARITHMETIC OPERATOR (*): 10% of the total
      let discount = total * 0.1;
      // ARITHMETIC OPERATOR (-): subtract the discount

      total = total - discount;
      lines.push("10% discount: -$" + discount.toFixed(2));
    } else {
      total = total + SHIPPING;
      lines.push("Shipping: $" + SHIPPING.toFixed(2));
    }
    // Javascript strings are primitive and immutable: All string methods produce a new string without altering the original string.
    /*The toUpperCase() method converts a string to uppercase letters.
     The toUpperCase() method does not change the original string.*/
    /*The trim() method removes whitespace from both sides of a string.
     The trim() method does not change the original string.*/

    // STRING METHODS: .trim() removes extra spaces, .toUpperCase() makes capitals
    let first = document.getElementById("first").value.trim();
    let last = document.getElementById("last").value.trim();
    let fullName = (first + " " + last).toUpperCase();

    // The HTML DOM (HTML Document Object Model) is an Object Model for HTML Documents.
    /*Often, with JavaScript, you want to manipulate HTML elements.To do so, you have to find the elements first. There are several ways to do this:Finding HTML elements by id|Finding HTML elements by tag name Finding HTML elements by class name|Finding HTML elements by CSS selectors|Finding HTML elements by HTML object collections*/

    /*The HTML DOM allows JavaScript to change both the text and the content of HTML elements.The easiest way to modify the content is by using the innerHTML property:*/

    /*The HTML DOM allows JavaScript to change the style of HTML elements To change the style of an HTML element, use this syntax:*/

    /*HTML form validation can be done by JavaScript.If a form field (fname) is empty, this function alerts a message, and returns false, to prevent the form from being submitted:*/

    // DOM: build the summary text and put it on the page
    let text = "<h2>Order summary</h2>";
    text =
      text +
      "<p>" +
      fullName +
      "<br>" +
      document.getElementById("email").value +
      "<br>Needed by " +
      document.getElementById("date").value +
      "</p>";

    // LOOP: add each line from the array to the text
    for (let i = 0; i < lines.length; i++) {
      text = text + lines[i] + "<br>";
    }
    text = text + "<h3>Total: $" + total.toFixed(2) + "</h3>";

    summary.innerHTML = text;

    /*The catch block executes only if an error occurs in the try block. The error object provides details about what went wrong.*/

    // CATCH: runs if something above threw an error
  } catch (error) {
    // BOOLEAN: now false because there was a problem
    ok = false;
    summary.innerHTML = "Error: " + error;

    /*The finally block executes after the try and catch blocks, whether an error occurred or not. It is commonly used for cleanup tasks (e.g., closing files, stopping loaders, etc.).*/

    // FINALLY: always runs, with or without an error
  } finally {
    summary.hidden = false;
    if (ok == true) {
      summary.style.borderColor = "#e0357a";
    } else {
      summary.style.borderColor = "red";
    }
  }
});

/*The addEventListener() method attaches an event handler to the specified element.The addEventListener() method attaches an event handler to an element without overwriting existing event handlers.*/

// EVENT LISTENER: runs when the Reset button is clicked
form.addEventListener("reset", function () {
  summary.hidden = true;
  total = 0;
});
