
// some string methods

// trim()
// toUpperCase()
// toLowerCase()
// slice

// let firstName = "    sanidhya   "; // string is immutable 
// aap kisi bhi existing string ko change nahi karega jab ki yeh nahi string create kardega and jo bhi method apply ho rahi h vo vah new string p work karega
// console.log(firstName.length);
//  let secondName = firstName.trim();
// console.log(firstName.length);
// console.log(firstName);

// console.log(secondName);

/// to uppercase

// let firstName = "sanidhya";
// let secondName =  firstName.toUpperCase();
// console.log(firstName);
// console.log(secondName);

/// to lowerCase 

// let firstName = "SANDIHYAJALWAR "

//  firstName = firstName.toLowerCase();
//  console.log(firstName);


// slice method === this is the important method when we have to taken out some portion from the existing string
// we have to start from the 0 or any index index and have to tell the that how many characters do you want from the existing string


// start index
// end index

// let firtName = "sanidhya";

// let secondName = firtName.slice(0,8);
// console.log(secondName);

 let myname = "johnsnow";

 
 for(let i=0; i<myname.length; i++){
     console.log(myname.slice(0,i+1));
 }
  
 let firstName = "michle_scoldfield"
 let secondname = firstName.slice(0,6);
 console.log(secondname);
 
