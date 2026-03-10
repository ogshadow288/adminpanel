import { db } from "../firebase.js"

export default async function handler(req,res){

 if(req.method !== "POST"){
  res.status(405).json({error:"method"})
  return
 }

 const d=req.body

 await db.collection("visits").add({
  ip:d.ip,
  country:d.country,
  city:d.city,
  device:d.device,
  browser:d.browser,
  os:d.os,
  event:d.event || "visit",
  time:Date.now()
 })

 res.json({status:"tracked"})
}