
const user1 = {
    firstName : "sanidhya",
    age: 8,
    about : function(){
        console.log(this.firstName, this.age);
        
    }
}
// user1.about();
const myfunt = user1.about.bind(user1); // still abhi tk maine kal nahi kiye hain i just stored the reference of user1.about when i call the myFunc() it giving me the undifined because we just stored the reference binding nahi hui hain abhi so use binding keyword to get the desired output 
 console.log(myfunt);
 // giving me the undifined 
