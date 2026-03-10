async function loadStats(){

const res=await fetch("/api/stats")
const data=await res.json()

document.getElementById("visits").innerText=data.totalVisits
document.getElementById("downloads").innerText=data.downloads

const labels = Object.keys(data.countries)
const values = Object.values(data.countries)

new Chart(document.getElementById("countryChart"),{
 type:"bar",
 data:{
  labels:labels,
  datasets:[{
   label:"Visitors",
   data:values
  }]
 }
})

}

async function loadVisits(){

const res=await fetch("/api/visits")
const data=await res.json()

const table=document.getElementById("table")

data.forEach(v=>{

const tr=document.createElement("tr")

tr.innerHTML=`
<td>${v.country}</td>
<td>${v.device}</td>
<td>${v.browser}</td>
<td>${v.event}</td>
`

table.appendChild(tr)

})

}

loadStats()
loadVisits()