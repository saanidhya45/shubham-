
// splice method 
// start, delete, insert

const myArray = ["item1","item2","item3"];
// for delete
// lets suppor i have to delete item2 
// myArray.splice(1,1);
// console.log(myArray);
/// it has deleted item2 // and yeh delete ke saath saath aapko return main bhi kuch dega


// myArray.splice(1,0, "inserted items");


// [ 'item1', 'inserted items', 'item2', 'item3' ]

/// now delet and insert together

myArray.splice(0,2,"inserted","inserte2")


console.log(myArray);

[ 'inserted', 'inserte2', 'item3' ]
