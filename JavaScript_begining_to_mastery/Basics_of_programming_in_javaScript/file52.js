
// sets (it is iterable)
// store data
// sets also have its own methods
// no Index-based access
// order is not guaranteed
// unique items only (no duplicates allowed)

const items = ["item1","item2","item3","item4"];

const numbers = new Set();


numbers.add(1);
numbers.add(2);
numbers.add(3);
numbers.add(4);
numbers.add(5);
numbers.add(6);
numbers.add(items);

for(let number of numbers){
   console.log(number);
}

//  if(numbers.has(1)){
//    console.log("1 is present") 
//  }
//  else{
//    console.log("1 is not present");
//  }
// console.log(numbers);

const myarray = [1,2,3,4,4,5,6,5,6];
// lets suppose i dont want the duplicates from it 

const hashset = new Set(myarray);
console.log(hashset);
console.log(myarray);

// some how i have to find out the lenght of the set // i can not use the length property like array for set so we will have to do it in another ways 

let size = 0;
for(let i of hashset){
   size++;
}
console.log(size);
// this is the way can find out the length of set 


// create a set 

 const st = new Set();
 st.add(1);
  st.add(2);
   st.add(3);
    st.add(4);
     st.add(5);

     console.log(st);


     let len = 0;
     for(let num of st){
      len++;
      console.log(num);
     }

   console.log(len);
   
 if(st.has(1)) {
   console.log(" one is present on the set");
 }
 else{
   console.log("one if not present on the set ");
 }
 console.log("one is not present on the set");
 