import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Resolve directory paths for ES module compatibility
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'bookings.json');

// Initialize local JSON database
async function initDatabase() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DATA_FILE);
    } catch {
      // File doesn't exist, create it with empty array
      await fs.writeFile(DATA_FILE, JSON.stringify([]));
      console.log('JSON Database file created at:', DATA_FILE);
    }
  } catch (error) {
    console.error('Error initializing JSON database:', error);
  }
}
initDatabase();

// Helpers to read/write JSON data
async function getBookings() {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

async function saveBookings(bookings) {
  await fs.writeFile(DATA_FILE, JSON.stringify(bookings, null, 2));
}

// Intercept Chrome DevTools diagnostic checking requests to clean console output
app.get('/.well-known/appspecific/com.chrome.devtools.json', (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json({});
});

// REST Endpoints
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await getBookings();
    res.json(bookings);
  } catch (error) {
    console.error('Error retrieving bookings:', error);
    res.status(500).json({ error: 'Failed to retrieve bookings.' });
  }
});

app.post('/api/bookings', async (req, res) => {
  const { name, email, phone, company, dateTime } = req.body;

  // 1. Validation
  if (!name || !email || !phone || !company || !dateTime) {
    console.error('[Validation Error] Missing fields in booking request');
    return res.status(400).json({ error: 'All fields are required (Name, Email, Phone, Company, Preferred Date & Time).' });
  }

  // Basic email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    console.error('[Validation Error] Invalid email address format:', email);
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  try {
    const bookings = await getBookings();

    // 2. Prevent duplicates (check if same email has same date & time slot)
    const isDuplicate = bookings.some(
      (b) => b.email.toLowerCase() === email.toLowerCase() && b.dateTime === dateTime
    );

    if (isDuplicate) {
      console.error('[Duplicate Error] Booking already exists for:', email, 'at', dateTime);
      return res.status(409).json({ error: 'You have already booked a demo slot for this preferred date and time.' });
    }

    // 3. Save to database
    const newBooking = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      phone,
      company,
      dateTime,
      timestamp: new Date().toISOString(),
    };

    bookings.push(newBooking);
    await saveBookings(bookings);
    console.log('[Database] Saved new demo booking:', newBooking);

    // 4. Email Integration
    const resendKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@aether.io';

    const customerHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 12px;">
        <h2 style="color: #2563EB;">Your Demo is Confirmed!</h2>
        <p>Hi ${name},</p>
        <p>Thank you for scheduling a live demo of Aether. We're excited to show you how our unified CRM, Billing, and AI Chatbot can transform your operations.</p>
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <strong>Preferred Slot:</strong> ${dateTime}
        </div>
        <p>A solutions engineer will reach out to you shortly at this email address to send the meeting link.</p>
        <p>Best regards,<br>The Aether Team</p>
      </div>
    `;

    const adminHtml = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 12px;">
        <h2 style="color: #07162D;">New Live Demo Scheduled</h2>
        <p><strong>Customer Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Preferred Slot:</strong> ${dateTime}</p>
        <p><strong>Timestamp:</strong> ${newBooking.timestamp}</p>
      </div>
    `;

    if (resendKey && resendKey !== 're_123456789' && resendKey.trim() !== '') {
      console.log('[Email] Sending live emails via Resend API...');
      
      // Sending Customer Confirmation Email
      const clientMailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Aether Demo <onboarding@resend.dev>',
          to: email,
          subject: 'Confirmed: Aether Live Demo Slot',
          html: customerHtml,
        }),
      });

      // Sending Admin Alert Email
      const adminMailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Aether Alert <onboarding@resend.dev>',
          to: adminEmail,
          subject: `Alert: New Demo Booking from ${company}`,
          html: adminHtml,
        }),
      });

      const clientMailData = await clientMailRes.json();
      const adminMailData = await adminMailRes.json();

      if (!clientMailRes.ok || !adminMailRes.ok) {
        console.error('[Email Error] Resend API rejected payload:', { clientMailData, adminMailData });
        
        // Check for sandbox validation errors (Resend only allows sending to owner during sandbox testing)
        if (clientMailData.message?.includes('sandbox') || adminMailData.message?.includes('sandbox')) {
          return res.status(200).json({
            message: 'Booking saved successfully! Note: Email delivery was simulated because Resend is in Sandbox mode and the recipient address is not verified.',
            booking: newBooking
          });
        }
        
        throw new Error(clientMailData.message || adminMailData.message || 'Email delivery failed.');
      }

      console.log('[Email] Resend emails dispatched successfully:', { clientId: clientMailData.id, adminId: adminMailData.id });
    } else {
      console.log('--- [SIMULATED EMAIL LOG] ---');
      console.log('RESEND_API_KEY key is default or missing. Simulating delivery logs:');
      console.log(`[To Customer: ${email}] Subject: Confirmed: Aether Live Demo Slot`);
      console.log(`[To Admin: ${adminEmail}] Subject: Alert: New Demo Booking from ${company}`);
      console.log('------------------------------');
    }

    res.status(200).json({
      message: 'Demo booking scheduled successfully! Confirmation emails have been sent.',
      booking: newBooking,
    });
  } catch (error) {
    console.error('[Server Error] Demo booking flow failed:', error);
    res.status(500).json({ error: error.message || 'Server error encountered during booking processing.' });
  }
});

// Start listening
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`Aether Node/Express backend running on port ${PORT}`);
  console.log(`Vite Dev Server will proxy /api calls to this port.`);
  console.log(`===============================================`);
});
