const router = require("express").Router();
const Record = require("../models/Record");
const auth = require("../middleware/auth");
const roles = require("../middleware/roles");

router.post("/", auth, roles("admin"), async (req,res)=>{
  const record = await Record.create({...req.body, userId:req.user.id});
  res.json(record);
});

router.get("/", auth, async (req,res)=>{
  const filters = {};
  if(req.query.type) filters.type = req.query.type;
  if(req.query.category) filters.category = req.query.category;
  res.json(await Record.find(filters));
});

router.put("/:id", auth, roles("admin"), async (req,res)=>{
  res.json(await Record.findByIdAndUpdate(req.params.id, req.body, {new:true}));
});

router.delete("/:id", auth, roles("admin"), async (req,res)=>{
  await Record.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

module.exports = router;