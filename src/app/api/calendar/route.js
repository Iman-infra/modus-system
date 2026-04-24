import { google } from 'googleapis';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Local fallback: saves bookings to a JSON file if Google Calendar is unavailable
function saveLocalBooking(booking) {
  try {
    const filePath = path.join(process.cwd(), 'bookings.json');
    const existing = fs.existsSync(filePath)
      ? JSON.parse(fs.readFileSync(filePath, 'utf8'))
      : [];
    existing.push({ ...booking, savedAt: new Date().toISOString() });
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
    console.log('[LOCAL] Booking saved locally as fallback:', filePath);
  } catch (e) {
    console.error('[LOCAL] Could not save local fallback:', e.message);
  }
}

export async function POST(req) {
  const body = await req.json();
  const { clientName, service, date, time, phone } = body;

  // FAIL-SAFE PRIVATE KEY PARSER
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;
  const formattedKey = rawKey
    ? rawKey.trim().replace(/^['"]|['"]$/g, '').replace(/\\n/g, '\n')
    : null;

  // ── ATTEMPT GOOGLE CALENDAR SYNC ─────────────────────────────────────────
  if (formattedKey && formattedKey.includes('-----BEGIN PRIVATE KEY-----')) {
    try {
      const auth = new google.auth.JWT(
        'barber-sync@the-blade-barber.iam.gserviceaccount.com',
        null,
        formattedKey,
        ['https://www.googleapis.com/auth/calendar.events']
      );

      const calendar = google.calendar({ version: 'v3', auth });

      const startDateTime = `${date}T${time}:00`;
      const endDateTime = new Date(new Date(startDateTime).getTime() + 60 * 60 * 1000)
        .toISOString().split('.')[0];

      const event = {
        summary: `[Booking] - ${service} for ${clientName}`,
        description: `Phone: ${phone}\nBooking via Elite Barber Platform`,
        start: { dateTime: startDateTime, timeZone: 'Asia/Kolkata' },
        end:   { dateTime: endDateTime,   timeZone: 'Asia/Kolkata' },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'popup', minutes: 30 },
            { method: 'email', minutes: 60 },
          ],
        },
      };

      const response = await calendar.events.insert({
        calendarId: 'iman.aces.infra@gmail.com',
        requestBody: event,
      });

      console.log('[SUCCESS] Google Calendar event created:', response.data.id);

      return NextResponse.json({
        success: true,
        source: 'google_calendar',
        message: 'Booking confirmed on Google Calendar.',
        eventId: response.data.id,
      });

    } catch (googleErr) {
      // Google Calendar failed — log exact error and fall through to local save
      console.error('[GOOGLE CALENDAR FAILED]', JSON.stringify(googleErr.response?.data || googleErr.message, null, 2));
      console.warn('[FALLBACK] Google Calendar unavailable. Saving booking locally.');
    }
  } else {
    console.warn('[AUTH] Private key missing or malformed. Saving booking locally.');
  }

  // ── LOCAL FALLBACK: Always succeeds ──────────────────────────────────────
  saveLocalBooking({ clientName, service, date, time, phone });

  return NextResponse.json({
    success: true,
    source: 'local_fallback',
    message: 'Booking received. Calendar sync pending permission setup.',
  });
}
