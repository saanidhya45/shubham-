 const url = "https://jsonplaceholder.typicode.com/posts"
 const option = {
    method : "POST",
    headers : {
      "Content-Type": "application/json"
    },
    body : JSON.stringify({
        title : "new post",
        id : "1",
        userId : "5"
    })
 }

 fetch(url,option)
 .then(response => response.json())
 .then((data =>{
    console.log("create data", data);
    return fetch(url)
 }))
 .then((response) =>{
    return response.json();
 })
 .then((data)=>{
    console.log(data); 
 })

 //  If you’re just starting out, I’d say start with Random Joke Generator or GitHub User Finder — both are super simple and help you understand the full flow:
// fetch → convert to JSON → display on webpage