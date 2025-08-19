const express = require("express");
const router = express.Router();
const users = require("../models/userSchema");


// router.get("/",(req,res)=>{
//     console.log("connect");
// })
// router.post("/register", async (req, res) => {
//     const { name, email, age, mobile, work, add, desc } = req.body;
//     if (!name || !email || !age || !mobile || !work || !add || !desc) {
//         res.status(404).json("Plz fill the data");
//     }

//     try {
//         const preuser = await users.findOne({ email: email })
//         console.log(preuser);
//         if (preuser) {
//             res.status(404).json("this is user is already present")

//         } else {
//             const adduser = new users({
//                 name, email, age, mobile, work, add, desc
//             });
//             await adduser.save();
//             res.status(201).json(adduser);
//             console.log(adduser);
//         }
//     } catch (error) {
//         res.status(404).json(error)

//     }

// })

router.post("/register", async (req, res) => {
    const { name, email, work, address, mobile, desc,age } = req.body;
    if (!name || !email || !work || !address || !mobile || !desc || !age) {
        return res.status(400).json("Please fill all the fields"); // ✅ return here
    }

    try {
        const preuser = await users.findOne({ email: email });
        console.log(preuser);
        if (preuser) {
            return res.status(400).json("This user is already present"); // ✅ return here
        }
        else{
            const adduser = new users({
                name, email, work, address, mobile, desc,age
            });
            console.log(adduser);
            await adduser.save();
            res.status(201).json(adduser);
        }

       

    } catch (error) {
        res.status(500).json(error);
    }
});

router.get("/getdata", async (req, res) => {
    try {
        const userdata = await users.find();
        res.status(201).json(userdata)
        // console.log(userdata);
    } catch (error) {
        res.status(404).json(error)
    }
})

router.get("/getuser/:id", async (req, res) => {
    try {
        console.log(req.params);
        const { id } = req.params;

        const userindividual = await users.findById({ _id: id });
        // console.log(userindividual);
        res.status(201).json(userindividual)

    } catch (error) {
        res.status(404).json(error)
    }

})

router.put("/updateuser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);
        
        const updateuser = await users.findByIdAndUpdate(id, req.body, {
            new: true
        });
        // console.log(updateuser);
        res.status(201).json(updateuser);

    } catch (error) {
        res.status(404).json(error);
    }
})

router.delete("/deleteuser/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const deleteuser = await users.findByIdAndDelete({ _id: id })
        // console.log(deleteuser);
        res.status(201).json(deleteuser);

    } catch (error) {
        res.status(404).json(error);
    }

})

module.exports = router;