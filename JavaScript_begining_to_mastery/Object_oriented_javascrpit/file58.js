/// ---- **** ------ //

// Object oriented JavaScript / Prototypal inheritance

 /// Methods 

 // function inside objects are knows as methods


//  const person = {
//     userid : 1,
//     firstName : "sanidhya",
//     age: 8,
//     about: function(){
//         console.log("person name is sanidhya and person age is 8")
//     }
//  }

//  const person = {
//     userid : 1,
//     firstName : "harshit",
//     age: 8,
//     about: function(){
//         console.log(`person name is ${this.firstName} and the age is ${this.age}`)
//     }
//  }

//  console.log(person.about);

//  person.about();
 
 // in future let suppose i am supposed to make some changes on my person object and i want to change the name sanidhya to harshit but in my the function key about which i have made still having the my name is sanidhya and the age is 8 
 /// and i want that jab me vo about function call karu to wahi name print ho jo name mere firstname wali key main set hain 

//  const person = {
//     userid : 1,
//     firstName : "harshit",
//     age: 8,
//     about: function(){
//         console.log(`person name is ${this.firstName} and the age is ${this.age}`)
//     }
//  } by this key word we can achive what we are wanting to achive now lets understand the this keyword in details 

// this ki value hame runtime p pata lagti hain 
// and jo yeh this keyword jo hain vo ek person object hi hain jaise hi main person object about method ko call karta hain to this jo hain vo person object bn jata hain and jo bhi us object yani person object ki keys hogi usko access kar skta haini

/// lets understand in more simpler 

 const person = {
    userid : 1,
    firstName : "harshit",
    age: 8,
    about: function(){
        console.log(this)
    }
 }

 person.about();  

//  { userid: 1, firstName: 'harshit', age: 8, about: [Function: about] } yeh output mila h mujhe jab mene person object about method ko call kiya and console.log(this) kiya to mujhe pura person object hi print kar ke de diya iska matlab this kuch nahi h bus it act like person object because maine person object se method call kiya isliye this person object ban gaya agar koi or object hota and main uske name se method call karta to mera this vo wala object k equal ho jata fir m this ki help se sarri key access kar pata this.firstname and this.age and this.address any method which i want 

// const userInfo = {
//      id : 1,
//      name: "sanidhya",
//      age: 34, 
//      address : "indore",
//      collage: "iist",
//      hobbies : ["singing","dancing","coding"],
//      aboutme : function(){
//           console.log(`my name is ${this.name} and my age is ${this.age} and my address is ${this.address} and i study in ${this.collage} collage, and my hobbies are ${this.hobbies}`);
          
//      }
// }

function userInfoes() {
    console.log(`person name is ${this.name} and age is ${this.age}`); 
}

const user1 = {
    name : "sanidhya",
    age : 23,
    aboutme : userInfoes
}

const user2 = {
    name : "shubham",
    age : 13,
    aboutme : userInfoes
}
const user3 = {
    name : "suvesh",
    age : 233,
    aboutme : userInfoes
}

user1.aboutme()
user2.aboutme()
user3.aboutme() 