function go(page){ window.location = page; }
function login(){
const id = document.getElementById("id").value;
const pass = document.getElementById("pass").value;
if(id && pass){
localStorage.setItem("user", id);
window.location = "dashboard.html";
}else{
alert("خطأ");
}}