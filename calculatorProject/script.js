
let str = "";

const mybtn = document.querySelectorAll(".btn")
console.log(mybtn)

mybtn.forEach((button) => {
   button.addEventListener("click", (e) => {
    if (e.target.innerHTML == "=") {
        str = eval(str)
          document.querySelector("input").value = str;
    } else if (e.target.innerHTML == "C") {
        str = "";
        document.querySelector("input").value = str;
    }else if (e.target.innerHTML == "/"*2) {
        str = ""
    }
    
    
    
    else{
        str = str + e.target.innerHTML
       document.querySelector("input").value = str;
    }

})
})