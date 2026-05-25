


async function login(event){
event.preventDefault();
const email = document.querySelector("#email").value;
const pass = document.querySelector("#pass").value;
const chec = document.querySelector("#chec").checked;

let tokennn ;
let adminn ;
let userid ;

await fetch("https://back.black-analysis-solutions.com/api/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ "email" : email,"password" : pass,"remember" : chec}),
  })
    .then((res) => res.json())
    .then((res) => {
console.log(res)
tokennn = res.access_token;
adminn = res.user.is_admin;
userid =res.user.id;

    })
localStorage.setItem("accessToken" , tokennn);
localStorage.setItem("isAdmin" , adminn );
if(adminn == 1  ){
  window.location.href = `http://localhost:3000/BAS/admin/${userid}`
}
if(adminn == 0 ){
  window.location.href = `http://localhost:3000/BAS/user/${userid}`
}
/* console.log({ "email" : email,"password" : pass,"remember" : chec}) */
}


window.addEventListener("load" , function(){
  const iframe = this.document.querySelector("iframe");
  const wind = iframe.contentWindow
  const data = {
    name : "rama"
  }
  wind.postMessage(JSON.stringify(data) , "*") 
})