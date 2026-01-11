import Email from "../models/email.model.js";

async function PostEmail(req, res) {
    console.log('POST /form hit!'); // Add this
    console.log('Request body:', req.body); // Add this
    
    const { firstName, lastName, gender, email, details } = req.body;

    try {
        const newEmail = await Email.create({ firstName, lastName, gender, email, details });
        console.log('Email saved:', newEmail); // Add this
        res.status(201).json({ message: "Form Submitted Successfully" });
    } catch (error) {
        console.error('Error saving email:', error); // Change to console.error and log full error
        res.status(500).json({ message: "Cannot Submit The Form", error: error.message }); // Send error message
    }
}

export default PostEmail;