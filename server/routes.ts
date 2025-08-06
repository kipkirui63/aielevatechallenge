import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema } from "@shared/schema";
import { z } from "zod";
import nodemailer from "nodemailer";
import Stripe from "stripe";
import dotenv from 'dotenv';
dotenv.config();


if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
});

// Email configuration for webserver email (cPanel/mail.crispai.ca)
const smtpConfig = {
  host: process.env.SMTP_HOST || "mail.crispai.ca",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false, // Use STARTTLS instead of SSL
  requireTLS: true, // Require TLS encryption
  auth: {
    user: process.env.SMTP_USER || process.env.EMAIL_HOST_USER,
    pass: process.env.SMTP_PASS || process.env.EMAIL_HOST_PASSWORD,
  },
  // Additional options for cPanel webserver email
  tls: {
    rejectUnauthorized: false, // Accept self-signed certificates
    servername: process.env.SMTP_HOST || "mail.crispai.ca"
  }
};

console.log("SMTP Configuration:", {
  host: smtpConfig.host,
  port: smtpConfig.port,
  secure: smtpConfig.secure,
  user: smtpConfig.auth.user
});

const transporter = nodemailer.createTransport(smtpConfig);

async function sendRegistrationEmail(registration: any) {
  const mailOptions = {
    from: process.env.ADMIN_EMAIL || "info@crispai.ca",
    to: process.env.ADMIN_EMAIL || "info@crispai.ca",
    subject: "New AI Elevate Challenge 2025 Registration",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B5CF6;">New Registration for AI Elevate Challenge 2025</h2>
        <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Registration Details:</h3>
          <p><strong>Name:</strong> ${registration.name}</p>
          <p><strong>Email:</strong> ${registration.email}</p>
          ${registration.phone ? `<p><strong>Phone:</strong> ${registration.countryCode} ${registration.phone}</p>` : ''}
          <p><strong>Registered At:</strong> ${new Date(registration.registeredAt).toLocaleString()}</p>
          <p><strong>Agreed to Terms:</strong> ${registration.agreedToTerms ? 'Yes' : 'No'}</p>
        </div>
        <p style="color: #6b7280; font-size: 14px;">
          This registration was submitted through the AI Elevate Challenge 2025 landing page.
        </p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Registration email sent successfully");
  } catch (error) {
    console.error("Failed to send registration email:", error);
    // Don't throw error - registration should complete even if email fails
  }
}


async function sendFreeConfirmationEmail(registration: any) {
  const mailOptions = {
    from: process.env.ADMIN_EMAIL || "info@crispai.ca",
    to: registration.email,
    subject: "You're In! Here's Your AI Elevate Challenge Access 🎉",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <div style="background: linear-gradient(135deg, #17abe8 0%, #004aad 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 28px;">You’re In! Here’s Your Access</h1>
  </div>
  <div style="padding: 30px; background: white; border-radius: 0 0 8px 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <h2 style="color: #8B5CF6;">Hi ${registration.name},</h2>
    <p>Congratulations, you’re officially registered for the AI Elevate Challenge, happening August 21st to 23rd! 🎉</p>
    <p>You’ve taken the first step toward finally understanding AI and learning how to use it to work smarter, not harder even if you’re not techie.</p>

    <p>👇 Here’s What You’ll Learn:</p>
    <ul style="padding-left: 20px;">
      <li> How to assess your business’ AI readiness</li>
      <li> How to think like an AI strategist</li>
      <li> How to build your own AI Agent (without coding)</li>
      <li> Real tools and workflows you can start using immediately</li>
    </ul>

<div style="background: linear-gradient(135deg, #17abe8 0%, #004aad 100%); padding: 20px; border-radius: 8px; margin: 20px 0; color: white;">
  <h3 style="margin-top: 0; text-align: center;">Zoom Access:</h3>
  <p style="text-align: center; color: black;">We go LIVE August 21st at 12PM EST</p>
  
  <div style="text-align: center; margin-top: 15px;">
    <a href="https://us06web.zoom.us/j/83077925327?pwd=vX7FWmURqz1fQQDcbjLMLzIy29DLkE.1" 
       style="background: white; color: #004aad; padding: 10px 20px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;" 
       target="_blank" rel="noopener noreferrer">
      Join Zoom Meeting
    </a>
  </div>

  <div style="text-align: center; margin-top: 15px;">
<a href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=AI+Elevate+Challenge&dates=20250821T160000Z/20250821T170000Z&details=Join+us+for+the+AI+Elevate+Challenge+with+Dr.+Uche+Udoha%0AZoom+Link%3A+https%3A%2F%2Fus06web.zoom.us%2Fj%2F83077925327%3Fpwd%3DvX7FWmURqz1fQQDcbjLMLzIy29DLkE.1&location=Zoom&trp=false"
   style="background: white; color: #004aad; padding: 10px 20px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
   Add to Calendar
</a>

  </div>
</div>



    <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
      <h3 style="margin-top: 0; color: #374151;">Join the Community on Skool and WhatsApp</h3>
      <p>All real-time updates, community support, bonus links, and important announcements will be shared here:</p>
      <p>
        Skool👉 <a href="https://www.skool.com/rise-with-ai-3810/about?ref=4da47a58c34146abb501f3c1a278764d" style="color: #8B5CF6; font-weight: bold;">Join VIP Skool Group</a><br>
        WhatsApp👉 <a href="https://chat.whatsapp.com/DsjZdRGrwOOK4PIdKOqX5M?mode=ac_t" style="color: #8B5CF6; font-weight: bold;">Join WhatsApp Group</a>
      </p>
    </div>

    <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #374151;">Want to Get the Most Out of the Challenge?</h3>
      <p>Upgrade to VIP for just $25 and unlock:</p>
      <ul style="margin: 0; padding-left: 20px;">
        <li>Build your very own AI Agent Live</li>
        <li>Access to CrispWrite – Our AI writing assistant</li>
        <li>SOP Agents to systemize your work faster</li>
        <li>Extended AI Readiness Assessment – Deeper insights on where to plug in AI</li>
        <li>Replay Access – Can’t make a session? No stress. You’ll get all recordings</li>
        <li>Live Support from the Crisp AI team during the builds</li>
      </ul>
      <div style="text-align: center; margin-top: 15px;">
        <a href="https://aielevatechallenge.crispai.ca/vip-upgrade" 
           style="background: #17abe8 ; color: white; padding: 10px 20px; text-decoration: none; border-radius: 25px; font-weight: bold; display: inline-block;">
          👉 Upgrade to VIP Now
        </a>
      </div>
    </div>

    <p>Need help or have questions? Just reply to this email or reach out to us at info@crispai.ca.</p>
    <p>We can't wait to see what you build with AI. You're in for something amazing.</p>
    <p>Welcome to the VIP circle!</p>
    <p><strong>The Crisp AI Team</strong><br/>
    <a href="https://www.crispai.ca" style="color: #8B5CF6;">www.crispai.ca</a></p>
  </div>
</div>

    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Free registration confirmation email sent successfully");
  } catch (error) {
    console.error("Failed to send free confirmation email:", error);
    // Don't throw error - registration should complete even if email fails
  }
}





async function sendVipConfirmationEmail(registration: any) {
  const mailOptions = {
    from: process.env.ADMIN_EMAIL || "info@crispai.ca",
    to: registration.email,
    subject: "You're Officially a VIP 🎉 Welcome to the AI Elevate Challenge!",
    html: `
       <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
  <div style="background: linear-gradient(135deg, #17abe8 0%, #004aad 100%); padding: 30px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 28px;">You're Officially a VIP 🎉</h1>
  </div>

  <div style="padding: 30px; background: white; border-radius: 0 0 8px 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
    <h2 style="color: #8B5CF6;">Hi ${registration.name},</h2>
    <p>Welcome aboard! You’re officially a VIP for the AI Elevate Challenge happening August 21st to 23rd!, and we couldn’t be more excited to have you.</p>

    <p>This isn’t just any challenge and you didn’t just sign up. You made an intentional investment in your growth, and we’re showing up for you every step of the way.</p>

    <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #374151;">🎁 Your VIP Access Unlocks:</h3>
      <ul style="margin: 0; padding-left: 20px;">
        <li>Build your very own AI Agent Live</li>
        <li>Access to CrispWrite – Our AI writing assistant</li>
        <li>SOP Agents to systemize your work faster</li>
        <li>Extended AI Readiness Assessment – Deeper insights on where to plug in AI</li>
        <li>Replay Access – Can’t make a session? No stress. You’ll get all recordings</li>
        <li>Live Support from the Crisp AI team during the builds</li>
      </ul>
    </div>

    <div style="background: linear-gradient(135deg, #17abe8 0%, #004aad 100%); padding: 20px; border-radius: 8px; margin: 20px 0; color: white;">
      <h3 style="margin-top: 0; text-align: center;">📅 Event Details:</h3>
      <p style="text-align: center;">🗓 Date: August 21st to 23rd, 2025</p>
      <p style="text-align: center;">🕒 Time:</p>
      <p style="text-align: center;">
        12:00 PM–1:00 PM EST: Free Daily Class<br/>
        <a href="https://us06web.zoom.us/j/83077925327?pwd=vX7FWmURqz1fQQDcbjLMLzIy29DLkE.1" style="color: white; text-decoration: underline;">Join Zoom Meeting</a>
      </p>
      <p style="text-align: center;">
        1:00 PM–3:00 PM EST: VIP Build Session<br/>
        <a href="https://us06web.zoom.us/j/85702096596?pwd=OMarL20FiGGWwBdC6oEprojlv5pLas.1" style="color: white; text-decoration: underline;">Join Zoom Meeting</a>
      </p>
    </div>

    <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
      <h3 style="margin-top: 0; color: #374151;">🎯 Join the Community on Skool and WhatsApp</h3>
      <p>All real-time updates, community support, bonus links, and important announcements will be shared here:</p>
      <p>
        Skool👉 <a href="https://www.skool.com/rise-with-ai-3810/about?ref=4da47a58c34146abb501f3c1a278764d" style="color: #8B5CF6; font-weight: bold;">Join VIP Skool Group</a><br>
        WhatsApp👉 <a href="https://chat.whatsapp.com/DsjZdRGrwOOK4PIdKOqX5M?mode=ac_t" style="color: #8B5CF6; font-weight: bold;">Join WhatsApp Group</a>
      </p>
    </div>

    <p>Need help or have questions? Just reply to this email or reach out to us at <a href="mailto:support@crispai.com" style="color: #8B5CF6;">support@crispai.com</a>.</p>
    <p>We can’t wait to see what you build with AI. You’re in for something amazing.</p>

    <p>Welcome to the VIP circle!</p>
    <p><strong>The Crisp AI Team</strong><br/>
    <a href="https://www.crispai.ca" style="color: #8B5CF6;">www.crispai.ca</a></p>
  </div>
</div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("VIP registration confirmation email sent successfully");
  } catch (error) {
    console.error("Failed to send VIP confirmation email:", error);
    throw error;
  }
}

 

export async function registerRoutes(app: Express): Promise<Server> {
  // Stripe payment intent endpoint for VIP upgrade
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { registrationId } = req.body;
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: 2500, // $25.00 in cents
        currency: "usd",
        metadata: {
          registrationId: registrationId?.toString() || "",
          type: "vip_upgrade"
        }
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Registration endpoint
  app.post("/api/register", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertRegistrationSchema.parse(req.body);
      
      // Check if email already exists
      const existingRegistration = await storage.getRegistrationByEmail(validatedData.email);
      if (existingRegistration) {
        return res.status(400).json({ 
          message: "This email is already registered for the summit" 
        });
      }

      // Create registration
      const registration = await storage.createRegistration(validatedData);
      
      // Send emails (don't wait for them to complete)
      Promise.all([
        sendRegistrationEmail(registration),
        sendFreeConfirmationEmail(registration)
      ]).catch(error => {
        console.error("Email sending failed:", error);
      });

      res.status(201).json({ 
        message: "Registration successful!", 
        registration: {
          id: registration.id,
          name: registration.name,
          email: registration.email
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error", 
          errors: error.errors 
        });
      }
      
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // VIP upgrade success endpoint
  app.post("/api/vip-upgrade-success", async (req, res) => {
    try {
      const { registrationId, paymentIntentId } = req.body;
      
      let targetRegistration;
      
      if (registrationId) {
        // If registration ID is provided, use it
        targetRegistration = await storage.getRegistrationById(parseInt(registrationId));
      } else if (paymentIntentId) {
        // If no registration ID but we have payment intent, get the registration from Stripe metadata
        try {
          const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
          const metadataRegistrationId = paymentIntent.metadata?.registrationId;
          if (metadataRegistrationId) {
            targetRegistration = await storage.getRegistrationById(parseInt(metadataRegistrationId));
          }
        } catch (stripeError) {
          console.error("Error retrieving payment intent:", stripeError);
        }
      }
      
      if (!targetRegistration) {
        return res.status(400).json({ message: "Could not find registration for VIP upgrade" });
      }
      
      // Update registration to VIP status
      await storage.updateRegistrationToVip(targetRegistration.id);
      
      // Get updated registration
      const registration = await storage.getRegistrationById(targetRegistration.id);
      
      if (registration) {
        // Send VIP confirmation email
        sendVipConfirmationEmail(registration).catch(error => {
          console.error("VIP confirmation email failed:", error);
        });
      }
      
      res.json({ message: "VIP upgrade successful!" });
    } catch (error) {
      console.error("VIP upgrade error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get registration stats
  app.get("/api/registrations/stats", async (req, res) => {
    try {
      const registrations = await storage.getAllRegistrations();
      res.json({ count: registrations.length });
    } catch (error) {
      console.error("Stats error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

