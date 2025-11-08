'use client';

import { useState, useEffect } from 'react';

interface CallLog {
  id: string;
  date: string;
  time: string;
  callerName: string;
  callerNumber: string;
  topic: string;
  duration: number;
  isImportant: boolean;
  isSpam: boolean;
  transcript: string;
  status: string;
}

export default function Home() {
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLog, setSelectedLog] = useState<CallLog | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    fetchCallLogs();
    const interval = setInterval(fetchCallLogs, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchCallLogs = async () => {
    try {
      const response = await fetch('/api/logs?limit=20');
      const data = await response.json();
      if (data.success) {
        setCallLogs(data.logs);
      }
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const sendChatMessage = async () => {
    if (!chatMessage.trim()) return;

    setChatLoading(true);
    const newHistory = [...chatHistory, chatMessage];

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: chatMessage,
          history: chatHistory
        })
      });

      const data = await response.json();
      if (data.success) {
        setChatHistory([...newHistory, data.response]);
      }
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setChatMessage('');
      setChatLoading(false);
    }
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <h1 style={{
            margin: 0,
            fontSize: '2.5rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold'
          }}>
            🌙 Iqra - AI Call Assistant
          </h1>
          <p style={{
            margin: '0.5rem 0 0 0',
            color: '#666',
            fontSize: '1.1rem'
          }}>
            Virtual Assistant for Syed Eman Ali Shah
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Call Logs Section */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            maxHeight: '700px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h2 style={{
              margin: '0 0 1.5rem 0',
              fontSize: '1.8rem',
              color: '#2c3e50'
            }}>
              📞 Recent Call Logs
            </h2>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                Loading call logs...
              </div>
            ) : callLogs.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                No calls yet. Waiting for incoming calls...
              </div>
            ) : (
              <div style={{
                flex: 1,
                overflowY: 'auto',
                marginRight: '-1rem',
                paddingRight: '1rem'
              }}>
                {callLogs.map((log) => (
                  <div
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    style={{
                      background: selectedLog?.id === log.id ? '#f0f4ff' : '#f8f9fa',
                      border: selectedLog?.id === log.id ? '2px solid #667eea' : '1px solid #e0e0e0',
                      borderRadius: '12px',
                      padding: '1rem',
                      marginBottom: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '0.5rem'
                    }}>
                      <div>
                        <div style={{
                          fontWeight: 'bold',
                          fontSize: '1.1rem',
                          color: '#2c3e50',
                          marginBottom: '0.25rem'
                        }}>
                          {log.callerName}
                        </div>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>
                          {log.callerNumber}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {log.isImportant && (
                          <span style={{
                            background: '#ff6b6b',
                            color: 'white',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                          }}>
                            IMPORTANT
                          </span>
                        )}
                        {log.isSpam && (
                          <span style={{
                            background: '#ffa500',
                            color: 'white',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '6px',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                          }}>
                            SPAM
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{
                      fontSize: '0.85rem',
                      color: '#444',
                      marginTop: '0.5rem',
                      lineHeight: '1.4'
                    }}>
                      {log.topic}
                    </div>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '0.75rem',
                      fontSize: '0.8rem',
                      color: '#888'
                    }}>
                      <span>{log.date} • {log.time}</span>
                      <span>{formatDuration(log.duration)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Details & Chat Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Call Details */}
            {selectedLog && (
              <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                borderRadius: '20px',
                padding: '2rem',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
              }}>
                <h2 style={{
                  margin: '0 0 1.5rem 0',
                  fontSize: '1.8rem',
                  color: '#2c3e50'
                }}>
                  📋 Call Details
                </h2>
                <div style={{ fontSize: '0.95rem', lineHeight: '1.8' }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Caller:</strong> {selectedLog.callerName}
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Number:</strong> {selectedLog.callerNumber}
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Date & Time:</strong> {selectedLog.date} at {selectedLog.time}
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Duration:</strong> {formatDuration(selectedLog.duration)}
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Status:</strong> {selectedLog.status}
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Topic:</strong> {selectedLog.topic}
                  </div>
                  {selectedLog.transcript && (
                    <div style={{
                      marginTop: '1.5rem',
                      padding: '1rem',
                      background: '#f8f9fa',
                      borderRadius: '8px',
                      borderLeft: '4px solid #667eea'
                    }}>
                      <strong>Transcript:</strong>
                      <div style={{ marginTop: '0.5rem', color: '#555' }}>
                        {selectedLog.transcript}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Chat with Iqra */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.95)',
              borderRadius: '20px',
              padding: '2rem',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              display: 'flex',
              flexDirection: 'column',
              height: selectedLog ? '300px' : '500px'
            }}>
              <h2 style={{
                margin: '0 0 1.5rem 0',
                fontSize: '1.8rem',
                color: '#2c3e50'
              }}>
                💬 Chat with Iqra
              </h2>

              <div style={{
                flex: 1,
                overflowY: 'auto',
                marginBottom: '1rem',
                padding: '1rem',
                background: '#f8f9fa',
                borderRadius: '12px'
              }}>
                {chatHistory.length === 0 ? (
                  <div style={{ color: '#888', textAlign: 'center', padding: '2rem' }}>
                    Assalamualaikum! I'm Iqra. How may I help you today?
                  </div>
                ) : (
                  chatHistory.map((msg, idx) => (
                    <div
                      key={idx}
                      style={{
                        marginBottom: '1rem',
                        padding: '0.75rem 1rem',
                        borderRadius: '12px',
                        background: idx % 2 === 0 ? '#667eea' : '#ffffff',
                        color: idx % 2 === 0 ? 'white' : '#2c3e50',
                        marginLeft: idx % 2 === 0 ? '0' : 'auto',
                        marginRight: idx % 2 === 0 ? 'auto' : '0',
                        maxWidth: '85%',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                      }}
                    >
                      {msg}
                    </div>
                  ))
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  placeholder="Type your message..."
                  disabled={chatLoading}
                  style={{
                    flex: 1,
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    border: '2px solid #e0e0e0',
                    fontSize: '1rem',
                    outline: 'none'
                  }}
                />
                <button
                  onClick={sendChatMessage}
                  disabled={chatLoading || !chatMessage.trim()}
                  style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: '12px',
                    border: 'none',
                    background: chatLoading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: chatLoading ? 'not-allowed' : 'pointer',
                    fontSize: '1rem'
                  }}
                >
                  {chatLoading ? '...' : 'Send'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: '2rem',
          textAlign: 'center',
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '0.9rem'
        }}>
          <p>Iqra AI Assistant - Powered by Anthropic Claude & ElevenLabs</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', opacity: 0.8 }}>
            Configure Twilio webhook to: /api/call-webhook
          </p>
        </div>
      </div>
    </div>
  );
}
