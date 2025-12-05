
// computed properties

const key1 = "objectkey1";
const key2 = "objectkey2";

const value1 = "myvalue1";
const value2 = "myvalue2";

// i have to create somthing like that

// const obj = {
//      objectkey1 : "myvalue1",
//      objectkey2 : "myvalue2".
// }

// const obj = {
//     key1 : value1,
//     key2 : value2
// }


const object = {
    [key1] : value1,
    [key2] : value2
}
console.log(object);
// now i am getting the desired output
