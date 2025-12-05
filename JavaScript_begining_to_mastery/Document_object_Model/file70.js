/// innerHtml
// 
    //   <div class="task">
    //     <h1 class="task_heading" id="main_heading" style="color: white">Manage your tasks <span style="display: none;">Hello</span></h1>
    //     <button style="padding: 10px 20px; width: 50%; align-self: center;"  class="first_btn">learn more</button>
    //   </div>

    /// yeh to specific div hena jisko main class de rakhi hain task and iske ander jo kuch bhi likha hua h usko main innerHtml kehta hun 

    const headLine = document.querySelector(".task");
    console.log(headLine);
    // and now i want to access the innerHtml

    console.log(headLine.innerHTML);
    /// now i can even change its inner htmls

    headLine.innerHTML = "<h1> Inner html changed </h1>"
    // i can even add something to the inner Html
    headLine.innerHTML +="<button class = \"btn\">submit</button>"
    console.log(headLine.innerHTML);
    