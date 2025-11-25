import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Resend } from "resend";

let connectionSettings: any;

// Get Resend credentials from Replit connector
async function getResendClient() {
  let apiKey: string;

  // Check if we're in Replit (has REPLIT_CONNECTORS_HOSTNAME)
  if (process.env.REPLIT_CONNECTORS_HOSTNAME) {
    // Replit environment - use connector
    const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
    const xReplitToken = process.env.REPL_IDENTITY
      ? "repl " + process.env.REPL_IDENTITY
      : process.env.WEB_REPL_RENEWAL
        ? "depl " + process.env.WEB_REPL_RENEWAL
        : null;

    if (!xReplitToken) {
      throw new Error("X_REPLIT_TOKEN not found for repl/depl");
    }

    const connectionSettings = await fetch(
      "https://" +
        hostname +
        "/api/v2/connection?include_secrets=true&connector_names=resend",
      {
        headers: {
          Accept: "application/json",
          X_REPLIT_TOKEN: xReplitToken,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => data.items?.[0]);

    if (!connectionSettings || !connectionSettings.settings.api_key) {
      throw new Error("Resend not connected");
    }

    apiKey = connectionSettings.settings.api_key;
  } else {
    // Local environment - use .env file
    apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY not found in .env file");
    }
  }

  return new Resend(apiKey);
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Email contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }

      const resend = await getResendClient();
      const fromEmail = "onboarding@resend.dev";

      // Send email to your email address
      await resend.emails.send({
        from: fromEmail,
        to: "samuelebbahboadi78@gmail.com",
        subject: "New Contact Form Submission",
        html: `<p>You have a new message from your portfolio contact form.</p>
               <p><strong>Email:</strong> ${email}</p>
               <p>Please reply directly to this email to respond.</p>`,
        replyTo: email,
      });

      res.json({
        success: true,
        message: "Email sent successfully",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({
        error: "Failed to send email",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}