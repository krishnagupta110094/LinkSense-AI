import nodemailer from "nodemailer";

export const sendOTPEmail = async (email: string, otp: string) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });

  const mailOptions = {
    from: '"LinkSense AI" <noreply@linksense.ai>',
    to: email,
    subject: "Verify your Digital Brain 🧠",
    html: `
      <div style="font-family: sans-serif; padding: 20px; background-color: #050505; color: white; border-radius: 10px;">
        <h2 style="color: #2dd4bf;">LinkSense Verification</h2>
        <p>Your OTP for registration is:</p>
        <h1 style="letter-spacing: 5px; color: #2dd4bf;">${otp}</h1>
        <p>This code will expire in 5 minutes.</p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};
