import { db } from "../firebase.js"

export default async function handler(req,res){

 const snap = await db.collection("visits")
 .orderBy("time","desc")
 .limit(200)
 .get()

 const data = snap.docs.map(d=>d.data())

 res.json(data)
}