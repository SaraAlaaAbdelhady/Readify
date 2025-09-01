


let email = document.getElementById("email");
let password = document.getElementById("password");
let loginbtn = document.getElementById("login");

let getemail = localStorage.getItem("Email");
let getpassword = localStorage.getItem("Password");

loginbtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (email.value === "" || password.value === "") {
    alert("Please fill data ");
  } else {
    if (
      email.value === getemail &&
      getemail.trim() &&
      password.value === getpassword &&
      getpassword.trim()
    ) {
     setTimeout(() => {
        localStorage.setItem("isLoggedIn", "true"); 

         window.location = "index.html";
        
     }, 1000);
    } else {
      alert("Your Email or Eassword is incorrect");
    }
  }
});
