
/// param destructuring

// object
// react

const person = {
    name: "sanidhya",
    age: "12",
    gender: "male"
}
// const printdetails = (object) => {
//     console.log(object.name);
//     console.log(object.age);
//     console.log(object.gender);
    
// }
// jab hame pata hai ki parameter as a object rahega to hum isse directly destructure kar skte hajn 

const printdetails = ({name:var1,gender:var2}) =>{
    console.log(var1);
    // console.log(age);
    console.log(var2);

}

printdetails(person);

