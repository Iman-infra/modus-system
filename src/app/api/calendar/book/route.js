import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { clientName, service, startTime, phone, token, calendarId } = await req.json();

    if (!token) {
      return NextResponse.json({ error: 'Authorization token required' }, { status: 401 });
    }

    // Direct Google Calendar API V3 call
    // We use 'primary' to save to the authorized user's calendar
    // or the specific calendarId if permissions allow.
    const googleRes = await fetch(`https://www.googleapis.com/calendar/v3/calendars/primary/events`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        summary: `💈 [Barber Booking] ${service}`,
        description: `Luxury Grooming Protocol for ${clientName}.\nContact: ${phone}\nAuthorized via Elite Concierge.`,
        start: {
          dateTime: startTime,
          timeZone: 'UTC', // Ensure this matches your local preference
        },
        end: {
          dateTime: new Date(new Date(startTime).getTime() + 60 * 60 * 1000).toISOString(),
          timeZone: 'UTC',
        },
        location: 'Luxury Elite Barbershop',
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'popup', minutes: 30 },
            { method: 'email', minutes: 60 },
          ],
        },
      }),
    });

    const data = await googleRes.json();

    if (!googleRes.ok) {
      console.error('Google Calendar API Error:', data);
      return NextResponse.json({ error: data.error?.message || 'Google API Failure' }, { status: googleRes.status });
    }

    console.log(`Success: Appointment for ${clientName} confirmed on Google Calendar.`);

    return NextResponse.json({ 
      success: true, 
      id: data.id,
      message: `Appointment for ${service} confirmed. Check your Google Calendar.` 
    });
  } catch (error) {
    console.error('Booking Internal Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
