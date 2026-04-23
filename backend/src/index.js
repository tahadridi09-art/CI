const express =require("express");
const cors=require("cors");

const app=express();
app.use(cors());
app.get("/", (req,res)=>{
	res.send("Backend working")
});
app.listen(5000, () =>consple.log("serveur running on port 5000")
