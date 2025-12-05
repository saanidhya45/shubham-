// (async()=>{
//    const url = "https://fakestoreapi.com/products";
//    console.log(url);
   
//    const fetchProducts = async () => {
//       try {
//         const response = await fetch(url);
//         return await response.json();
//       } catch (error) {
//         console.log("error")
//       }
//    }

//    const products = fetchProducts();
//    console.log(fetchProducts());
//    console.log("array");
   
// })

(async()=>{
  const url = "https://fakestoreapi.com/products"
const containerEl = document.querySelector(".container");
const SearchDisplayEl = document.getElementById("search_input");

const fetchProducts = async () => {
    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
      console.log("handled error");
    }
}

fetchProducts().then((data)=>{
   const products = data;
   
    
   const generateProducts = (product) =>{
     return `
                       <div class="image_div">
                <img src="${product.image}" alt="image">
            </div>
            <div class="description_div">
                <div class="about_div">
                    <h3>${product.title}</h3>
                    <p>${product.description}</p>
                </div>
                <div class="button_div">
                    <button>${product.price}</button>
                </div>
     `
   }
   
   const renderProducts = (products) =>{
    products.forEach((product)=>{
      const newDiv = document.createElement('div');
      newDiv.classList.add("product_box");
      newDiv.innerHTML = generateProducts(product);
      containerEl.append(newDiv);
    })
   }
     
const checkTextContent = (text, searchText) => {
  console.log(text);
  
  return text.toString().toLowerCase().includes(searchText);
};
   const filterHandler = (event) => {
    const searchText = event.target.value.toLowerCase();
    console.log(searchText);
    
    const filteredProducts = products.filter((product)=>{
        return(
          checkTextContent(product.description,searchText) ||
          checkTextContent(product.price,searchText) ||
          checkTextContent(product.title,searchText)
        )
    })
  renderProducts(filteredProducts);
  };

   SearchDisplayEl.addEventListener("keyup",filterHandler);
  
})
})();
