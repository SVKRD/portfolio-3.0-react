const express = require("express");
const { Resend } = require("resend");
const Contact = require("../models/Contact");

const router = express.Router();
const resend = new Resend(process.env.RESEND_API_KEY);

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    // Validate required fields
    const fields = { name, email, subject, message };

    for (const [field, value] of Object.entries(fields)) {
      if (typeof value !== "string" || value.trim() === "") {
        return res.status(400).json({
          status: "error",
          message: `${field} is required and must be text.`,
        });
      }
    }

    // Clean submitted values
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    // Validate field lengths
    if (cleanName.length > 100) {
      return res.status(400).json({
        status: "error",
        message: "Name cannot exceed 100 characters.",
      });
    }

    if (cleanEmail.length > 254) {
      return res.status(400).json({
        status: "error",
        message: "Email cannot exceed 254 characters.",
      });
    }

    if (cleanSubject.length > 150) {
      return res.status(400).json({
        status: "error",
        message: "Subject cannot exceed 150 characters.",
      });
    }

    if (cleanMessage.length > 5000) {
      return res.status(400).json({
        status: "error",
        message: "Message cannot exceed 5000 characters.",
      });
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        status: "error",
        message: "Please enter a valid email address.",
      });
    }

    // Save contact message to MongoDB
    const newContact = new Contact({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    await newContact.save();

    // Send email notification via Resend
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: "vinod1996reddy@gmail.com",
        replyTo: cleanEmail,
        subject: `New Portfolio Message: ${cleanSubject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${cleanName}</p>
          <p><strong>Email:</strong> ${cleanEmail}</p>
          <p><strong>Subject:</strong> ${cleanSubject}</p>
          <p><strong>Message:</strong></p>
          <p>${cleanMessage.replace(/\n/g, "<br>")}</p>
        `,
      });
    }

    return res.status(201).json({
      status: "success",
      message: "Contact message saved successfully!",
    });
  } catch (error) {
    console.error("Contact submission error:", error.message);

    return res.status(500).json({
      status: "error",
      message: "Unable to save your message. Please try again later.",
    });
  }
});

module.exports = router;