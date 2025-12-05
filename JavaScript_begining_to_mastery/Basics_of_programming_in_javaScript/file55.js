
// optional chanining

const user ={
    firstname: "sanidhya",
    // address: {housenumber: '1234'}
    // agr me isko comment kardun and then user.address.housenumber access karu to then i want ki vo error na de vo undefined de undefined chl jayega but error nahi chalega 

}

console.log(user?.firstname);
console.log(user?.address?.housenumber); // ek address name ki key uski value khud ek object hai

// how its checking 
// ? agar user exist karta hai tabhi merko uska firstname de // agar user exist nahi karta to mujhe underfined de

