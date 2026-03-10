(async function(){

const API="/api"

const geo=await fetch("https://ipapi.co/json/").then(r=>r.json())

const data={
 ip:geo.ip,
 country:geo.country_name,
 city:geo.city,
 browser:navigator.userAgent,
 os:navigator.platform,
 device:navigator.userAgent,
 event:"visit"
}

fetch(API+"/track",{
 method:"POST",
 headers:{"Content-Type":"application/json"},
 body:JSON.stringify(data)
})

})();