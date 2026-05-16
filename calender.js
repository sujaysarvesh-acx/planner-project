const days=["Time","Monday","Tuesday","Wednesday",  "Thursday" , "Friday","Saturday","Sunday"]
const table=document.getElementById("plannerTable")
let saveDate=JSON.parse(localStorage.getItem("planner"))||{}

let headerRow="<tr>"
days.forEach(day=>{
  headerRow+=`<th>${day}</th>`
})

headerRow+="</tr>"

table.innerHTML+=headerRow

for(let hour=9; hour<=18; hour++){
  let displayhour;
  if(hour<12){
    displayhour=`${hour} AM`
  }
  else if(hour===12){
    displayhour=`${hour} PM`
  }
  else{
    displayhour=`${hour-12} PM`
  }
  let row=`<tr>`
  row+=`<td>${displayhour}</td>`

  for(let day=1;day<=7;day++){
    let key=`${days[day]}-${displayhour}`
    let saveText=saveDate[key]||""
    row+=`<td><textarea data-key="${key}" placeholder= "enter task">${saveText}</textarea></td>`

  }
  row+="</tr>"
  table.innerHTML+=row

}
const textareas=document.querySelectorAll("textarea")

textareas.forEach(textarea=>{
  textarea.addEventListener("input",function(){
    let key=textarea.dataset.key
    saveDate[key]=textarea.value
    localStorage.setItem("planner",JSON.stringify(saveDate))
  })
})

