// function add(a,b){
//     console.log(a+b);
// }
// add(10,20);


// function sub(a,b){
//     return a-b;
// }

// result=sub(10,5);
// console.log(result);


// const mul=(a,b)=>{
//     console.log(a*b);
// }

// const hello=()=>{
//     console.log("hello guys ")
// }

// function countt(str){
//     let count=0;
//     str=str.toLowerCase();
//     for (let i=0;i<str.length;i++){

//     if(str[i]=='a'||str[i]=='e'||str[i]=='i'|| str[i]=='o'||str[i]=='u'){
//             count++;

//     }
// }
//     console.log(count);
// }  


// const result=(str)=>{
//     let count=0;
//     str=str.toLowerCase();
//     for (let i=0;i<str.length;i++){

//     if(str[i]=='a'||str[i]=='e'||str[i]=='i'|| str[i]=='o'||str[i]=='u'){
//             count++;

//     }
// }
//     return count;
// }  


// let arr=[1,4,6,3,4,8,7,3,29];
// arr.forEach(odd);
// function odd(cal){
// console.log(cal*cal);
// }   

// let arr=[6,8,9,10];
// newArr=arr.filter((val)=>{
//     return val%2!=0;
// })

// let arr=[2,3,5,7];
// let fina=arr.reduce((result,current)=>{
//     return result>current ?result:current;
// })
// console.log(fina)


// let marks=[87,93,64,99,86];
// const topper=marks.filter((val)=>{
//     return val>90;
// })
// console.log(topper)

// let iin=prompt("enter a number");
// let num=[];
// for(let i=1;i<=iin;i++){
//     num.push(i);
//     }
// const summ=num.reduce((pre,curr)=>{
//     return pre+curr;
// })
// const prod=num.reduce((pre,curr)=>{
//     return pre*curr;
// })
// console.log("original arrray  ",num);
// console.log("sum of the all array  ",summ);
// console.log("the product of the array is ",prod);

// Q1.
// const numbers=[2,4,6,8];
// let squre=numbers.map((val)=>{

//     return val*val;
// })
// console.log(squre)


// Q2.
// const numbers=[2,4,6,8,7,5,3,12];
// let even=numbers.filter((val)=>{
//     return val%2==0;
// })
// console.log(even);

// Q3.
// const numbers=[2,4,6,8,7,5,3,12];
// let sum=numbers.reduce((pre,curr)=>{
//     return pre+curr;
// })
// console.log(sum);


// Q4
// const nam=["sawai","nikhil","aman","ravi"];
// nam.forEach((val)=>{
//     console.log(val);
// })


// Q5
// const fruts=["apple","banana","cheary"];
// const upp=fruts.map((val)=>{
//     return val.toUpperCase();
// })
// console.log(upp);


// Q6.
// const scores=[45,67,89,23];
// for (val of scores){
//     if(val>50){
//         console.log(val);
//     }
// }

// Q7.
// const nums=[1,2,3,4,5,6];

// let evens=nums.reduce((count,curr)=>
//    curr%2==0?count+1:count,0)


// console.log(evens);;

// Q8.
// const number=[1,2,3,4,5,6];
// const dub=number.map((val)=>{
//     return val+val;
// })
// const result=dub.filter((val)=>{
//     return val>5;
// })
// console.log(result);

// Q9.
// const names=["ram","sita","laksman","hanuman"];
// const rs=names.filter((val)=>{
//     return val.length>5;
// })
// const result=rs.forEach((val)=>{
//     console.log(val);
// })

//Q10.
// const arr=[12,45,2,67,34];
// let largest=arr.reduce((pre,curr)=>{
//     return pre>curr?pre:curr;
// })
// console.log(largest);


// Q11.
// const nums = [3, 8, 11, 14, 21, 30];
// console.log(nums);
// let dub=nums.map((val)=>{
//     return val+val;
// })

// let odd=dub.filter((val)=>{
//    return val%2!=0;
// })
// console.log(odd);

// Q12.
// const words = ["hello", "world", "javascript", "rocks"];
// let len=words.map((val)=>{
//     return val.length;
// })
// console.log(len);


// Q13.
// const arr = [2, 3, 4];
// let squre=arr.map((val)=>{
//     return val*val;
// })
// let sum=squre.reduce((pre,curr)=>{
//     return pre+curr;
// })
// console.log(sum);

// Q14.
// const pricesUSD = [10, 20, 30];
// let inr=pricesUSD.map((val)=>{
//     return val*83;
// })
// console.log(inr);

// Q15.
// const marks = [45, 78, 32, 90, 56];
// let pass=marks.filter(val=>
//      val >= 50);

// pass.forEach((val)=>{
//     console.log(val);
// })

// Q16.
// const nums = [2, 3, 4, 5];
//  let prod=nums.reduce((pre,curr)=>{
//     return pre*curr;
// })
// console.log(prod);

// Q17.
// const ages = [18, 22, 25, 30];

// let total=ages.reduce((pre,curr)=>pre+curr,0);
// let avg=total/ages.length;


// console.log(avg);

// Q18.
// const nam=["ram","sita","lakshman","hanuman"];
// const resutl=nam.reduce((pre,curr)=>{
//     return pre.length<curr.length?curr:pre;

// })
// console.log(resutl);


// Q19.
// const firstNames = ["Sawai", "Nikhil", "Aman"];
// const lastNames = ["Nai", "Joshi", "Verma"];
// let fullname=[];
// fullname=firstNames.map((val,index)=>{
//    return  val+"  "+lastNames[index] })


// Q20.

// const words = ["sun", "earth", "galaxy", "moon", "star"];
// let max=words.filter(val=> val.length>4)
// .reduce((acc)=>acc+1 ,0);

// console.log(max);

document.body.style.background = 'white';
// Q1.

// document.querySelector("p").innerText='hello dom'

// Q2.
// document.querySelector(".div").style.background='blue';

// Q3.
// let title=document.querySelector(".h").innerHTML;
// console.log(title);

// Q4. 
// let newItem=document.createElement("li");
// newItem.textContent="samsung";
// document.querySelector("ul").appendChild(newItem);

// Q5.
// function removelist(){
//     const container=document.getElementById("container");

//     if(container.lastElementChild){
//         container.removeChild(container.lastElementChild);
//     }

// }
// function addlist(){
//     const newitem=document.createElement("h1");
//      let container=document.getElementById("container").firstChild.innerText;
//      newitem.textContent="lund le le";

//     document.getElementById("container").appendChild(newitem);
// }

// Q6.
// function addclass(){
//     const btn=document.getElementById("butn");
//     btn.classList.add("active")
// }

// Q7.
// function toggleImage(){
//     const img=document.getElementById("imgg");
//     if(img.src.includes("logo.png")){
//         img.src="mern.png";

//     }else{
//         img.src="logo.png";
//     }
// }

// const imges=["c++.jpg","logo.png","mern.png","python.png"];
// let index=0;
// function slidshow(){
//     const im=document.getElementById("imgg");
//     for(let i=0;i<imges.length;i++){

//        im.src=imges[i++];
//     }



// }
// function tooglebtn(){
// let btncl=document.getElementById("theme").innerText;
// if (btncl=='dark'){
//     document.body.style.background='black';
//     document.body.style.color='white';
//     document.getElementById("theme").innerText="light";
// }else{
//     document.body.style.background='white';
//     document.body.style.color='black';
//     document.getElementById("theme").innerText="dark";
// }
// }

// const para=document.getElementById("para");
// para.addEventListener("mouseover",()=>{
//     para.style.color='red';
// });
// para.addEventListener("mouseout",()=>{
//     para.style.color="black";
//     para.style.cursor='pointer';
// });



// let cal=document.getElementById("parent").children;
// console.log(cal.length)

// const inn=document.getElementById("inputfild");
// const dis=document.getElementById("display");
// inn.addEventListener("input",()=>{
//    dis.textContent=inn.value;
// })

// function creating(){
//     const container=document.getElementById("container");
//     const box=document.createElement("div");
//     box.classList.add("box");
//     box.style.background=getrandomcolor();
//     container.appendChild(box);
// }

// function getrandomcolor(){
//     const letter="0123456789ABCDEF";
//     let color="#";
//     for(let i=0;i<6;i++){
//         color+=letter[Math.floor(Math.random()*16)];
//     }
//     return color;
// }



//  function creating(){
// let input=document.createElement("input");
// input.placeholder='enter a task';
// let taskbtn=document.createElement("button");
// taskbtn.textContent='Add Task';
// let dbtn=document.createElement("button");
// dbtn.textContent='delete';
// let taskDiv=document.createElement("div");
// taskDiv.appendChild(input);
// taskDiv.appendChild(taskbtn);
// taskDiv.appendChild(dbtn);
// input.classList.add("input");
// taskbtn.classList.add("addtask");
// dbtn.classList.add("dbtn");
// let contaienr=document.getElementById("container");
// contaienr.appendChild(taskDiv);
// taskbtn.addEventListener("click",()=>{
//   creating();
// });
// dbtn.addEventListener("click",()=>{
//   taskDiv.remove();
// })
//   }

//   creating();


// let btn=document.createElement("button");
// btn.innerHTML='<i>click me</i>';
// btn.style.background='red';
// btn.style.color='white';
// document.body.prepend(btn);


// let pp = document.querySelector(".para");
// function add() {
//     pp.innerText = Number(pp.innerText) + 1;
// }

// function minus() {
//     pp.innerText = Number(pp.innerText) - 1;
// }
// function reset() {
//     pp.innerText = '0';
// }

// function geting() { 
//   let count=0;
//   const correctAnswers={
//     1:"object",
//     2:"Both B and C",
//     3:"22",
//     4:"JSON.parse()"

//   };
//   const oldResult=document.querySelector(".score-card");
//   if(oldResult)oldResult.remove();

//   for(let q in correctAnswers){
//     let selected=document.querySelector(`input[name='${q}']:checked`);

//     if(selected){
//       if(selected.value===correctAnswers[q]){
//         count++;
//         selected.parentElement.style.color="green";
//       }else{
//         selected.parentElement.style.color='red';
//       }
//     }
//   }

//   let card=document.createElement("div");
//   card.classList.add("score-card");
//   card.innerHTML=`
//   <h2> your score:${count}/4</h2>
//   <p><strong>Correct Answer</strong></p>
//   <ul>
//     <li>Q1.object</li>
//     <li>Q2.Both B and C</li>
//     <li>Q3.22</li>
//     <li>JSON.parse()</li>
//   </ul>
//   `
//   document.body.append(card);
// }

// function geting(){
//   let result=document.querySelector("input[name='rating']:checked");
//   let para=document.getElementById("para");
//   if(result){
//   para.textContent=`you selected ${result.value}`;
//   }
  
// }

// function geting(){
//   let result=document.querySelector("input[name='theme']:checked");
//   if(result){
//     if(result.value=="dark"){
//       document.body.style.background='black';
//       document.body.style.color='white';
//     }else{
//       document.body.style.background='white';
//       document.body.style.color='black';
//     }
//   }
// }

// function geting(){
//   let result=document.querySelector("input[name='lang']:checked");
//   let heading=document.getElementById("heading");
//   if(result){
// heading.innerText=result.value;
//   }
// }
// function geting(){
//   let result=document.querySelector("input[name='1']:checked");
//   if(result){
//     if(result.value==="Programming Language"){
//       console.log("correct answer");
//       result.parentElement.style.color='green';
//     }else{
//       console.log("incorrect answers");
//       result.parentElement.style.color='red';
//     }
//   }
// }

// function geting(){
//   let fun=document.querySelector("input[name='fun']:checked");
//   let para=document.getElementById("heading");
   
//   if(fun){
//     para.innerText=fun.value;
    
//   }else {
//     para.innerText = "Please select one option";
//   }
 
  
// }

// function geting(){
//   let fun=document.querySelector("input[name='fun']:checked");
//   let heading=document.getElementById("heading");
//   if(fun){
//  heading.innerText=` You belong to :${fun.value} group`;
//   }else{
//     heading.innerText="please select anyone";
//   }
  
 
// }

    // function showSignup() {
    //     document.getElementById("loginForm").style.display = "none";
    //     document.getElementById("signupForm").style.display = "block";
    // }
    // function showLogin() {
    //     document.getElementById("signupForm").style.display = "none";
    //     document.getElementById("loginForm").style.display = "block";
    // }

// function signup(){

//   let name = document.getElementById("name").value;
//   let email = document.getElementById("email").value;
//   let pass = document.getElementById("password").value;

//   localStorage.setItem("username", name);
//   localStorage.setItem("email", email);
//   localStorage.setItem("password", pass);

//   console.log("Account created!");
//   document.getElementById("result").innerText="your password is :"+pass;
// }




// function login(){
//   let logemail = document.getElementById("logname").value;
//   let logpass = document.getElementById("logpass").value;

//   let email = localStorage.getItem("email");
//   let password = localStorage.getItem("password");

//   if(!email || !password){
//     console.log("No account found. Please sign up first.");
//     return;
//   }

//   if(email === logemail && password === logpass){
//        window.location.href = "welcome.html";
//   } else {
//     alert("Wrong email or password");
//   }
// }





// function saveName(){
//   let name = document.getElementById("name").value;

//   // save in local storage
//   localStorage.setItem("name", name);

//   // show on screen
//   let para = document.createElement("p");
//   para.innerText = name;

//   document.body.appendChild(para);
// }

// function showName(){
//   let storedName = localStorage.getItem("name");
//   if(storedName){
//     let para = document.createElement("p");
//     para.innerText = storedName;
//     document.body.appendChild(para);
//   }
// }
// async function getimg(){
//   try{
//    let res=await fetch("https://dog.ceo/api/breeds/image/random");
//    let data=await res.json();
//    let img=document.createElement("img");
//    img.src=data.message;
//    img.style.width='350px';
//    img.style.border='2px solid black';
//    document.body.append(img);
//   }catch(error){
//     console.log("error",error);
//   }
// }

// async function sendata(){

//     let data={
//       title:"hello",
//       body:"Learining API POST request",
//       userId:1
//     };
//     let res=await fetch("https://jsonplaceholder.typicode.com/posts",{
//       method:"POST",
//       headers:{
//         "Content-Type": "application/json"
      
//       },
//       body:JSON.stringify(data)
//     });
//  let result=await res.json();
//  console.log(result);
//   }

//   sendata();


// async function sendata(){
//   let data={
//     name:"sawai",
//     course:"bca",
//     marks:95
//   };
//   let res=await fetch("https://jsonplaceholder.typicode.com/posts",{
//     method:"POST",
//     headers:{
//         "Content-Type": "application/json"
//     },
//     body:JSON.stringify(data)
//   });
//   let resutl=await res.json();
//   console.log(resutl);
// }
// sendata();


// let like = document.createElement("button");
// like.innerText = "Like";
// document.body.append(like);

// async function getMovie() {
//   let movie = document.getElementById("movie").value;
//   let result = document.getElementById("result");
//   let favrate = document.getElementById("favrate");

//   let res = await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=283334d6`);
//   let data = await res.json();

//   if (data.Response === "False") {
//     result.innerHTML = "<h3>Movie not found!</h3>";
//     return;
//   }

//   // Show movie details
//   result.innerHTML = `
//     <h1>${data.Title}</h1>
//     <img src="${data.Poster}" width="250">
//     <p><strong>Year:</strong> ${data.Year}</p>
//     <p><strong>Genre:</strong> ${data.Genre}</p>
//     <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
//     <p><strong>Plot:</strong> ${data.Plot}</p>
//   `;

//   //SAVE the movie title in localStorage on Like click
//   like.onclick = () => {
//     localStorage.setItem("Title", data.Title);
//     alert("Movie added to favourites!");
//   };

//   // Show favourite movie when favrate button is clicked
//   favrate.onclick = () => {
//     let fav = localStorage.getItem("Title");
//     if (fav) {
//       result.innerHTML = `<h2>Your Favourite Movie: ${fav}</h2>`;
//     } else {
//       result.innerHTML = "<h3>No favourite movie saved</h3>";
//     }
//   };
// }



// async function getMovie(){
//   try{
//   let movie=document.getElementById("movie").value;
//   let result=document.getElementById("result");
  
//   let res=await fetch(`https://www.omdbapi.com/?t=${movie}&apikey=283334d6`);
//   let data=await res.json();
//   if(data.Response==='False'){
//     result.innerHTML=`${movie} is not found`;
//     return;
//   }
//   result.innerHTML=
//   `<h1>${data.Title}</h1>
//   <img src=${data.Poster} width="250">
//    <p><strong>Year:</strong> ${data.Year}</p>
//     <p><strong>Genre:</strong> ${data.Genre}</p>
//    <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
//     <p><strong>BoxOffice:</strong> ${data.BoxOffice}</p>
//      <p><strong>Plot:</strong> ${data.Plot}</p>
//   `
// }catch(error){
//   result.innerHTML=
//   `<h1>${error}something wrong`;
// }

// }

// const movies = [
//   "Inception",
//   "Avatar",
//   "Titanic",
//   "Interstellar",
//   "Iron Man",
//   "The Matrix",
//   "Joker",
//   "Dangal",
//   "KGF",
//   "The Avengers"
// ];

// document.getElementById("btn").addEventListener("click", async () => {
//   let random = movies[Math.floor(Math.random() * movies.length)];

//   let res = await fetch(`https://www.omdbapi.com/?t=${random}&apikey=283334d6`);
//   let data = await res.json();

//   if (data.Response === "False") return;

//   document.getElementById("movieCard").classList.remove("hidden");
//   document.getElementById("poster").src = data.Poster;
//   document.getElementById("title").textContent = data.Title;
//   document.getElementById("year").textContent = "Year: " + data.Year;
//   document.getElementById("plot").textContent = data.Plot;
// });

// // 🌙 Light / Dark Mode
// const toggle = document.getElementById("themeToggle");

// toggle.addEventListener("click", () => {
//   document.body.classList.toggle("dark");
//   toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
// });



 
  let movies = [
  "Inception",
  "Avatar",
  "Titanic",
  "Interstellar",
  "Iron Man",
  "The Matrix",
  "Joker",
  "Dangal",
  "KGF",
  "The Avengers"
];

for (let i = 0; i < movies.length; i++) {
  let random = movies[i];

  let div = document.getElementById("box");
  let box = document.createElement("div");
  box.classList.add("movie-card");  // ⭐ Important
  div.appendChild(box);

  fetch(`https://www.omdbapi.com/?t=${random}&apikey=283334d6`)
    .then(res => res.json())
    .then(data =>
      box.innerHTML = `
        <img src="${data.Poster}" alt="poster">

        <div class="info">
          <h2>${data.Title}</h2>
          <p><strong>Year:</strong> ${data.Year}</p>
          <p><strong>Genre:</strong> ${data.Genre}</p>
          <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
          <p><strong>BoxOffice:</strong> ${data.BoxOffice}</p>
          <p><strong>Plot:</strong> ${data.Plot}</p>
        </div>
      `
    );
}





function togle(){
  let btn=document.getElementById("theme");
  if (btn.innerText==="🌙"){
    document.body.style.background='black';
    document.body.style.color='white';
   

    btn.innerText="☀️";
  }else{
    btn.innerText="🌙";
    document.body.style.background="white";
    document.body.style.color="black";

  }
}

async function getMovie() {
  let input=document.getElementById("input").value;
  let res=await fetch(`https://www.omdbapi.com/?t=${input}&apikey=283334d6`);
  let data=await res.json();
  box.innerHTML = `
        <img src="${data.Poster}" alt="poster" width="350">

        <div class="info">
          <h2>${data.Title}</h2>
          <p><strong>Year:</strong> ${data.Year}</p>
          <p><strong>Genre:</strong> ${data.Genre}</p>
          <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
          <p><strong>BoxOffice:</strong> ${data.BoxOffice}</p>
          <p><strong>Plot:</strong> ${data.Plot}</p>
        </div>
      `
  
}

function redirect(){
  window.location.href = "login.html"; 
}

