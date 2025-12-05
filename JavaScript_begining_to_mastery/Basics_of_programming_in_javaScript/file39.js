
/// function returing function 

const myfunct = () =>{
    const hello = () => {
      console.log("hello world");
    }
    return hello;
}

const ans = myfunct();
ans();