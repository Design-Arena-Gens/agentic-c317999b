# 🌙 Iqra - AI Call Assistant

Intelligent, emotionally engaging AI call-handling assistant with realistic voice interactions, automated call management, and smart notification system.

## 📋 Description

Iqra is a sophisticated AI-powered virtual assistant designed for Syed Eman Ali Shah. She answers incoming calls with a warm, natural voice, understands conversations in Urdu and English, intelligently categorizes calls, and automatically notifies Eman of important matters via WhatsApp and email.

## ✨ Core Features

1. **🎙️ Natural Voice Interactions**
   - Soft, calm, lovely female voice (Polly.Aditi)
   - Fluent in Urdu and English
   - Natural emotional expression and professional flow

2. **🤖 Intelligent Call Analysis**
   - Powered by Anthropic Claude AI
   - Automatic call categorization (Important/Urgent/Casual/Spam)
   - Real-time conversation understanding
   - Context-aware responses

3. **📱 Smart Notifications**
   - WhatsApp Business API integration
   - Gmail notifications with detailed summaries
   - Urgent call alerts
   - Caller information and timestamps

4. **📊 Call Management**
   - Comprehensive call logging system
   - Detailed transcripts and analysis
   - Duration tracking
   - Call history dashboard

5. **🎨 Beautiful Web Dashboard**
   - Real-time call log updates
   - Interactive call details viewer
   - Live chat interface with Iqra
   - Modern, responsive design

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/)
- Twilio account with phone number
- Anthropic API key
- WhatsApp Business API access
- Gmail account with app password

### Installation

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd iqra-ai-assistant
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your credentials:
   - `ANTHROPIC_API_KEY`: Your Anthropic API key
   - `TWILIO_ACCOUNT_SID`: Twilio account SID
   - `TWILIO_AUTH_TOKEN`: Twilio auth token
   - `TWILIO_PHONE_NUMBER`: Your Twilio phone number
   - `WHATSAPP_API_URL`: WhatsApp Business API endpoint
   - `WHATSAPP_TOKEN`: WhatsApp access token
   - `EMAN_WHATSAPP`: Eman's WhatsApp number
   - `GMAIL_USER`: Gmail address
   - `GMAIL_PASS`: Gmail app password
   - `EMAN_EMAIL`: Eman's email address

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
iqra-ai-assistant/
├── app/
│   ├── api/
│   │   ├── call-webhook/      # Twilio incoming call handler
│   │   ├── call-transcribe/   # Call transcription processor
│   │   ├── call-complete/     # Call completion handler
│   │   ├── logs/              # Call logs API
│   │   └── chat/              # Chat with Iqra API
│   ├── page.tsx               # Main dashboard
│   └── layout.tsx             # App layout
├── lib/
│   ├── ai-engine.ts           # Claude AI integration
│   ├── database.ts            # Call log database
│   └── notifications.ts       # WhatsApp & Email notifications
├── data/                      # Call logs storage (auto-created)
├── package.json
├── tsconfig.json
├── next.config.js
└── .env.example
```

## 🛠️ Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm start` - Runs the production build
- `npm run lint` - Runs the linter

## 🔧 Twilio Configuration

1. Log in to your [Twilio Console](https://console.twilio.com/)
2. Navigate to your phone number settings
3. Set the webhook URL for incoming calls:
   ```
   https://your-domain.vercel.app/api/call-webhook
   ```
4. Set HTTP method to `POST`
5. Save configuration

## 📱 WhatsApp Business API Setup

1. Get access to [WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)
2. Obtain your phone number ID and access token
3. Set `WHATSAPP_API_URL` to: `https://graph.facebook.com/v17.0/{phone-number-id}/messages`
4. Add your access token to `WHATSAPP_TOKEN`

## 📧 Gmail Configuration

1. Enable 2-factor authentication on your Gmail account
2. Generate an [App Password](https://support.google.com/accounts/answer/185833)
3. Use this app password in `GMAIL_PASS`

## 📚 Technologies Used

- **Frontend**: Next.js 14, React 18, TypeScript
- **AI**: Anthropic Claude (Sonnet 4)
- **Voice**: Twilio Voice API with Amazon Polly
- **Notifications**: WhatsApp Business API, Nodemailer
- **Deployment**: Vercel
- **Database**: File-based JSON storage

## 🎯 How It Works

1. **Incoming Call**: User calls the Twilio number
2. **Iqra Answers**: Warm greeting in natural voice
3. **AI Listening**: Conversation is recorded and transcribed
4. **Intelligent Analysis**: Claude AI analyzes intent and importance
5. **Smart Action**:
   - If important: Send notifications to WhatsApp & Email
   - If spam/casual: Polite closure
6. **Logging**: All calls saved with transcripts and analysis
7. **Dashboard**: Real-time updates in web interface

## 🌟 Example Conversations

**Important Business Call:**
```
Caller: "Hi, this is Ahmed from ABC Corp. I need to discuss the project proposal."
Iqra: "Assalamualaikum Ahmed! Thank you for calling. Let me note down your message
       for Syed Eman Ali Shah. Could you please share more details about the proposal?"
[Notification sent to Eman's WhatsApp & Email]
```

**Casual Call:**
```
Caller: "Hey, just calling to say hi!"
Iqra: "Assalamualaikum! Thank you for reaching out. Eman is currently unavailable,
       but I'll let him know you called. Have a peaceful day ahead. Allah Hafiz."
[No notification - marked as casual]
```

**Spam Call:**
```
Caller: "Congratulations! You've won a prize..."
Iqra: "Thank you for calling. Have a peaceful day ahead. Allah Hafiz."
[Marked as spam - no notification]
```

## 🚀 Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or use the Vercel dashboard:
1. Import your GitHub repository
2. Add environment variables in project settings
3. Deploy automatically

## 📝 API Endpoints

- `POST /api/call-webhook` - Twilio webhook for incoming calls
- `POST /api/call-transcribe` - Process call transcriptions
- `POST /api/call-complete` - Handle call completion
- `GET /api/logs` - Retrieve call logs
- `POST /api/chat` - Chat with Iqra

## 🔐 Security Considerations

- Never commit `.env` file
- Use environment variables for all secrets
- Implement rate limiting for production
- Validate Twilio webhook signatures
- Secure WhatsApp & Email credentials

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Created For

Syed Eman Ali Shah

## 🤖 Powered By

- Anthropic Claude AI
- Twilio Voice & Messaging
- Next.js & Vercel

---

*Built with ❤️ by AI to serve humanity*