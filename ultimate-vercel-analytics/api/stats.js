import { db } from "../firebase.js"

export default async function handler(req,res){

 const snap = await db.collection("visits").get()

 let visits = snap.size
 let downloads = 0
 let countries = {}

 snap.docs.forEach(doc=>{

  const v = doc.data()

  if(v.event==="download") downloads++

  if(v.country){
   countries[v.country] = (countries[v.country] || 0) + 1
  }

 })

 res.json({
  totalVisits:visits,
  downloads:downloads,
  countries:countries
 })

}