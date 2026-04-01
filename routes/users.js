const router = require("express").Router();
const User = require("../models/User");
const auth = require("../middleware/auth");
const roles = require("../middleware/roles");

router.get("/", auth, roles("admin"), async (req,res)=>{
  res.json(await User.find());
});

router.put("/:id", auth, roles("admin"), async (req,res)=>{
  res.json(await User.findByIdAndUpdate(req.params.id, req.body, {new:true}));
});

module.exports = router;