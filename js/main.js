let email =document.getElementById('email');
let pass =document.getElementById('pass');
let btn = document.querySelector('#button');
let home = document.querySelector('.content');

let users = JSON.parse(localStorage.getItem("users")) || [];

btn.addEventListener("click", ()=>
{
    let user = validate();
    if( user != null)
    {
        localStorage.setItem("currentUser", JSON.stringify(user)); 
        window.location.href = "home.html";
    }
    else
    {
        Swal.fire({
          icon: "error",
           title: "Oops...",
            text: "Your email or Password is not valid!",
           });
    }
});

function validate()
{
    for(let i=0 ; i< users.length ;i++)
    {
        if(users[i].email== email.value && users[i].pass== pass.value)
        {
            return users[i];
        }
    }
    return null;
}