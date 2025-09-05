let namein =document.getElementById('name');
let email =document.getElementById('email');
let pass =document.getElementById('pass');
let btn = document.querySelector('#button');

let users =[];
users = JSON.parse(localStorage.getItem("users")) || [];

let nameregex= /^[a-zA-Z]+([ '-][a-zA-Z]+)*$/;
let emailregex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

btn.addEventListener("click", ()=>{

    if(namein.value !='' && email.value !='' && pass.value !='')
    {
    if(nameregex.test(namein.value) && emailregex.test(email.value) && dublicateemail(email.value)==false)
    {
            users.push({
                name: namein.value,
                email: email.value,
                pass :pass.value
            });
            localStorage.setItem("users", JSON.stringify(users));
            clear();
            console.log(users);

            Swal.fire({
                icon: "success",
                title: "Success",
                text: "User added successfully!"
            });

    }
    else if(emailregex.test(email.value)==false)
    {
        Swal.fire({
          icon: "error",
           title: "Oops...",
            text: "Your email is not valid!",
           });
    }
    else if (!nameregex.test(namein.value)) {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Your name is not valid! (Only letters allowed)"
    });
     }
    else if(dublicateemail(email.value)==true)
     {
         Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Email is already registered"
    });
     }
     else if (pass.value.length < 6) {
    Swal.fire({
        icon: "error",
        title: "Weak password",
        text: "Password must be at least 6 characters!"
    });
    }

    }
    else
    {
       Swal.fire({
            icon: "warning",
            title: "Missing fields",
            text: "Please fill in all fields!"
        });
    }
});

function dublicateemail(email)
{
    let flag =false;
    for(let i=0 ;i < users.length ; i++)
    {
        if(email == users[i].email)
        {
            return true;
        }
    }
    return flag;
}

function clear()
{
         namein.value='';
         email.value='';
         pass.value='';
}


