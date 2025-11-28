const express = require("express");
const router = express.Router();   
router.get("/getData", (req, res) => {  
    const { nama } = req.query;
    return res.send("Hallo " + nama);   
});

module.exports = router;   
