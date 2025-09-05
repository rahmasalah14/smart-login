let home = document.querySelector('.content');
let currentUser = JSON.parse(localStorage.getItem("currentUser"));
let btn = document.getElementById('logout')
if (currentUser) {
    home.innerHTML = `<h1>Welcome ${currentUser.name}!</h1>`;
}
else {
    window.location.href = "index.html";
}

btn.addEventListener("click",()=>{

   localStorage.removeItem("currentUser");

   window.location.href = "index.html";

});
