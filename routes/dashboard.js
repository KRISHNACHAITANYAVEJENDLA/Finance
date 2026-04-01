const router = require("express").Router();
const Record = require("../models/Record");
const auth = require("../middleware/auth");

router.get("/summary", auth, async (req,res)=>{
  const records = await Record.find();

  let income = 0, expense = 0;

  records.forEach(r => {
    if(r.type === "income") income += r.amount;
    else expense += r.amount;
  });

  res.json({
    totalIncome: income,
    totalExpense: expense,
    netBalance: income - expense
  });
});

module.exports = router;