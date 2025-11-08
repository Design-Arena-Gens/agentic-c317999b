import { NextRequest, NextResponse } from 'next/server';
import { getCallLogs, updateCallLog } from '@/lib/database';

// Handle call completion
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const callSid = formData.get('CallSid') as string;
    const from = formData.get('From') as string;
    const callDuration = formData.get('CallDuration') as string;

    console.log('Call completed:', { callSid, from, callDuration });

    // Find and update the call log
    const logs = getCallLogs();
    const recentLog = logs
      .filter(log => log.callerNumber === from && log.status === 'ongoing')
      .sort((a, b) => new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime())[0];

    if (recentLog) {
      updateCallLog(recentLog.id, {
        duration: parseInt(callDuration) || 0,
        status: 'completed'
      });

      // Determine closing message based on importance
      const closingMessage = recentLog.isSpam || !recentLog.isImportant
        ? "Thank you for reaching out. Have a peaceful day ahead. Allah Hafiz."
        : "Thank you for calling. Your message has been forwarded to Syed Eman Ali Shah. Allah Hafiz.";

      const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="en-IN">
    ${closingMessage}
  </Say>
  <Hangup/>
</Response>`;

      return new NextResponse(twiml, {
        headers: {
          'Content-Type': 'text/xml',
        },
      });
    }

    // Default closing
    const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="en-IN">
    Thank you for calling. Have a peaceful day ahead. Allah Hafiz.
  </Say>
  <Hangup/>
</Response>`;

    return new NextResponse(twiml, {
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  } catch (error) {
    console.error('Call completion error:', error);

    const errorTwiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="en-IN">
    Thank you for calling. Goodbye.
  </Say>
  <Hangup/>
</Response>`;

    return new NextResponse(errorTwiml, {
      status: 500,
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  }
}
