import { NextRequest, NextResponse } from 'next/server';
import { getCallLogs, updateCallLog } from '@/lib/database';
import { analyzeCallIntent } from '@/lib/ai-engine';
import { sendNotifications } from '@/lib/notifications';

// Handle call transcription from Twilio
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const transcriptionText = formData.get('TranscriptionText') as string;
    const callSid = formData.get('CallSid') as string;
    const from = formData.get('From') as string;

    console.log('Transcription received:', { callSid, transcriptionText });

    // Find the call log by phone number and recent time
    const logs = getCallLogs();
    const recentLog = logs
      .filter(log => log.callerNumber === from && log.status === 'ongoing')
      .sort((a, b) => new Date(b.date + ' ' + b.time).getTime() - new Date(a.date + ' ' + a.time).getTime())[0];

    if (recentLog && transcriptionText) {
      // Analyze the call
      const analysis = await analyzeCallIntent({
        transcript: [transcriptionText],
        callerInfo: {
          number: from,
          name: recentLog.callerName
        }
      });

      // Update call log with analysis
      updateCallLog(recentLog.id, {
        transcript: transcriptionText,
        topic: analysis.summary,
        isImportant: analysis.isImportant,
        isSpam: analysis.isSpam,
        callerName: analysis.callerName || recentLog.callerName
      });

      // Send notifications if important
      if (analysis.isImportant && !analysis.isSpam) {
        await sendNotifications({
          callerName: analysis.callerName || 'Unknown Caller',
          callerNumber: from,
          time: recentLog.time,
          summary: analysis.summary,
          isUrgent: analysis.isUrgent
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Transcription processing error:', error);
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
  }
}
