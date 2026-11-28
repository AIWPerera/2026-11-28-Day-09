console.log("Hello, World!");

//local storage set 
localStorage.setItem("Name", "Kamal Perera");
localStorage.setItem("Age", "25");
localStorage.setItem("Country", "Sri Lanka");


//local storage clear all data
// localStorage.clear();


//accessing the data from local storage
console.log(localStorage.getItem("Name"));
console.log(localStorage.getItem("Age"));
console.log(typeof localStorage.getItem("Country"));

//local storage remove item
//localStorage.removeItem("Name");

//console.log(localStorage.getItem("Name")); // This will log null since the item has been removed




//setting an object in local storage
let customer = {
    name: "Kamal Perera",
    age: 25,
    country: "Sri Lanka"
};

localStorage.setItem("customer", customer);       // This will store the object as a string "[object Object]"
console.log(localStorage.getItem("customer"));    // This will log "[object Object]"

stringConversion = JSON.stringify(customer);      // Convert the object to a JSON string
console.log(stringConversion);                    // This will log the JSON string representation of the object

localStorage.setItem("customer", stringConversion); // Now the object is stored as a JSON string in local storage
console.log(localStorage.getItem("customer"));    // This will log the JSON string representation of the object

//one liner to store an object in local storage
localStorage.setItem("customer", JSON.stringify(customer)); // This will store the object as a JSON string in local storage




//(Q)------------------------------------------------------

//local storage clear all data
 localStorage.clear();



let cutomerList = [ 
    {
        name: "Nimmal Perera",
        age: 25,
        country: "Sri Lanka"
    },
    {   name: "Kamal Perera",
        age: 29,
        country: "India"
    },
    {
        name: "Amal Perera",
        age: 30,
        country: "Pakistan"
    }
];
localStorage.setItem("customerList", JSON.stringify(cutomerList)); // Store the array of objects as a JSON string in local storage      
console.log(localStorage.getItem("customerList")); // This will log the JSON string representation of the array of objects

//--------------------------------------------------------




    