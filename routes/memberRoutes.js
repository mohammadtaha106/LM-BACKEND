import express from 'express';
import { Member } from '../models/Member.js';

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {  name, email , phone ,role } = req.body;
    if (!name || !email || !phone) {
      return res.status(400).json({ message: "Name, Email, and Phone are required" });
    }

    const existingMember = await Member.findOne({ email });
if (existingMember) {
  return res.status(400).json({ message: "Email already exists" });
}
    const newMember = new Member({
        name,
        email,
        phone,
        role
    });
    await newMember.save();
    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

router.get("/", async (req, res) => {
    try {
        
        const members = await Member.find();
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
        

    }
})

router.get("/:id", async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);
        if (!member) {
            return res.status(404).json({ message: "Member not found" });
        }
        res.status(200).json(member);
    }
    catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const {id} = req.params
        const {name, email , phone ,role} = req.body

        if(!name || !email || !phone){
            return res.status(400).json({message: "Name, Email, and Phone are required"});
        }
        
        const updateMember = await  Member.findByIdAndUpdate(id, {name, email , phone ,role}, {new:true})
        if (!updateMember) {
            return res.status(404).json({ message: "Member not found" });
            
        }

        res.status(200).json(updateMember);


    } catch (error) {
        
        res.status(500).json({ message: "Server Error", error: error.message });
    }
})
    
router.delete("/:id", async (req, res) => {
    try {
        const {id} = req.params
        const deleteMember = await Member.findByIdAndDelete(id)
        if (!deleteMember) {
            return res.status(404).json({ message: "Member not found" });
        }
        res.status(200).json({ message: "Member deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
        console.log(error);
    }
})




export default  router;