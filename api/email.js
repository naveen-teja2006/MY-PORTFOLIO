let nodemailer = require("nodemailer");
module.exports = async (req, res) => {
    // Allow only post requests
    if (req.method !== 'POST') {
        return res.status(405).json({
            success: false,
            message: 'Method not allowed'
        });
    }
    try {
        // All fields validation
        let { name, email, description } = req.body;
        if (!name || !email || !description) {
            return res.status(400).json({

                success: false, message: 'All fields are required'
            });
        }
        // Create transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
        // Email configuration
        const mailOptions = {
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `Portfolio Contact: ${name}`,
            text: `
                Name: ${name}
                Email: ${email}

                Message:
                ${description}
            `,
            html: `
                <h2>New Portfolio Message</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${description.replace(/\n/g, "<br>")}</p>
            `
        };
        // Send email
        await transporter.sendMail(mailOptions);

        return res.status(200).json({
            success: true,
            message: "Your message has been sent successfully!"
        });

    } catch (error) {
        console.error("Email Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send email. Please try again.",
            code:error.code
        });
    }
}