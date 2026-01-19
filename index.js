let btn = document.getElementById("add");
let h4 = document.querySelector("h4"); 
let check = 0;

btn.addEventListener("click" , function(){
    if(check == 0){
        h4.innerHTML="Friends"
        h4.style.color="#a3c29d"
        btn.innerHTML="Remove Friend"
        check = 1

    }
else{
        h4.innerHTML="Stranger"
        h4.style.color="white"
         btn.innerHTML="add Friend"
        check = 0

}
})



