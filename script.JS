// video-73
function createCard(tital, cName, views, monthsOld, duration, thumbnail){
    // Finish this function
    

     let viewStr
     if (views<1000){
       viewStr = views
     }
     else if (views<1000000){
       viewStr = views/1000 +"k"
     }
     else {
       viewStr = views/1000000 +"m"
     }
     
     
     let html = `<div class="card">
                   <div class="image">
                     <img src="${thumbnail}" alt="thumbnail">
                     <div class="capsule">${duration}</div>
                     
                   </div>
                   <div class="text"> <h1> ${tital}</h1>
                    <p>${cName}   .${viewStr} views .${monthsOld} months ago</p>
                   </div>
                 </div>`
     document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML+html
   }



createCard("Introduction to Backend | sigma web dev video #2", "codeWithHarry", 570, 7, "31:32", "thumbnail.png ")
createCard("Introduction to Backend | sigma web dev video #3", "codeWithHarry", 570000, 7, "31:32", "thumbnail.png ")
createCard("Introduction to Backend | sigma web dev video #4", "codeWithHarry", 5700000, 7, "31:32", "thumbnail.png ")

function createBpc(trainNO, trainLink, startTime, coachNO, brakeCylender){
  let html = `<div class="page">BPC page
                <div class="header">Train no.-${trainNO} <br>link train-${trainLink} <br>train start time- ${startTime}</div>
                <div class="body">coach no.- ${coachNO} <br>Brake cylender- ${brakeCylender}</div>
                <div class="footer" > <pre>sign of train manage                sign of JE/SSE/C&W</pre>  </div>
              </div>`
    document.querySelector(".file").innerHTML = document.querySelector(".file").innerHTML+html
}

createBpc("22475", "22476", "13:50","204604 223160 192717 213599 194223", "176")
createBpc("22979", "22980", "04:20","242227 213507 201160", "152")
createBpc("14723", "14724", "14:10","054587 114590 131180", "96")