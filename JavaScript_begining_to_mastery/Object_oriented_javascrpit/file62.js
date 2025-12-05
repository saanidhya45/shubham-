
const user = {
    firstName : "sanidhya",
    lastName : "sharma",
    email : "sanidhya_jalwar012@gmail.com",
    age : 22,
    address : "house Number, colony, pincode, state",
    about: function(){
        return `${this.firstName} is ${this.age} years old`
    },
    is18: function(){
        return this.age >= 18;
    }
}

// lets yeh to 1 object hain and suppose i do have a millions of user then ek ek user object thodi banaene bethunga  

// function 
