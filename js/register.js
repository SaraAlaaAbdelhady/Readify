let first_name = document.querySelector("#first_name");
let last_name = document.querySelector("#last_name");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let registerbtn = document.querySelector("#register");

registerbtn.addEventListener("click", function (e) {
    e.preventDefault()
  if (
    first_name.value === "" ||
    last_name.value === "" ||
    email.value === "" ||
    password.value === ""
  ) {
    window.alert("please fill data");
  } else {
    localStorage.setItem("First_Name", first_name.value);
    localStorage.setItem("Last_Name", last_name.value);
    localStorage.setItem("Email", email.value);
    localStorage.setItem("Password", password.value);
    localStorage.setItem("isLoggedIn", "true");
    window.alert("Account created succsesfully");

    // alert("Saved to localStorage!");
    setTimeout(() => {
      window.location= "login.html";
    }, 1000);
  }
});
