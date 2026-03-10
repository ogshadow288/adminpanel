import { db } from "../firebase.js"

export default async function handler(req,res){

 if(req.method==="GET"){

  const doc = await db.collection("config").doc("download").get()
  res.json(doc.data() || {})

 }

 if(req.method==="POST"){

  await db.collection("config").doc("download").set({
   link:req.body.link
  })

  res.json({status:"updated"})

 }

}