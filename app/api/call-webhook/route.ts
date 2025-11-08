import { NextRequest, NextResponse } from 'next/server';
import { addCallLog, updateCallLog } from '@/lib/database';
import { analyzeCallIntent } from '@/lib/ai-engine';
import { sendNotifications } from '@/lib/notifications';

// Twilio webhook handler for incoming calls
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const callSid = formData.get('CallSid') as string;
    const from = formData.get('From') as string;
    const callStatus = formData.get('CallStatus') as string;

    console.log('Incoming call:', { callSid, from, callStatus });

    // Generate unique call ID
    const callId = `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create initial call log
    const now = new Date();
    addCallLog({
      id: callId,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      callerName: 'Unknown Caller',
      callerNumber: from,
      topic: 'Incoming call',
      duration: 0,
      isImportant: false,
      isSpam: false,
      transcript: '',
      status: 'ongoing'
    });

    // TwiML response to answer call and start recording
    const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="en-IN">
    Assalamualaikum, this is Iqra, Syed Eman Ali Shah's virtual assistant. How may I help you today?
  </Say>
  <Record
    maxLength="300"
    transcribe="true"
    transcribeCallback="/api/call-transcribe"
    action="/api/call-complete"
    playBeep="false"
  />
</Response>`;

    return new NextResponse(twiml, {
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  } catch (error) {
    console.error('Call webhook error:', error);

    const errorTwiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Aditi" language="en-IN">
    I apologize, but I am experiencing technical difficulties. Please try calling again later.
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
