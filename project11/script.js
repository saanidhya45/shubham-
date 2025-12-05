
  const qrform = document.getElementById("qr-form");

  qrform.addEventListener("submit",(event)=>{
        event.preventDefault();

        const formData = new FormData(qrform);
        // now this formdata contains all the form valus either it will be an input or might a button anything 
        const text = formData.get("qrText");
        // this get method will help us to get the value of input jista type text hain
        console.log('text', text);
        
  })