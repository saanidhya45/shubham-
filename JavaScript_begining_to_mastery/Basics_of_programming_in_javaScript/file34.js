
// lexical scope
 const myVar = "value1";
function myApp(){
   
    const myfunction1 = () => {
        // const myVar = "value59"
        console.log("inside myfunction1", myVar);    
    }
    const myfunction2 = () =>{}
    const myfunction3 = () => {}
    console.log(myVar);
    myfunction1()
    
}
// yeh jo maine myfunction1 define kiya hena myApp k under to myfunction1 ka lexical environemnt hua myApp
myApp();