import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

interface EmailData {
  subject: string;
  body: string;
  sender_email: string;
  sender_name: string;
  indicators?: string[];
}

// Hardcoded emails for Phase 1 (will be replaced with AI in Phase 2)
const phishingTemplates = [
  {
    subject: '🚨 URGENT: Verify Your Account Immediately',
    body: 'Dear valued customer,\n\nYour account has been flagged for suspicious activity. Click the link below within 24 hours to verify your identity, or your account will be permanently suspended.\n\nVerify Now: http://secure-verify.tk/login\n\nThank you,\nSecurity Team',
    sender_email: 'security@paypa1-secure.com',
    sender_name: 'PayPal Security',
    indicators: ['Urgency tactics', 'Suspicious domain', 'Threatening language'],
  },
  {
    subject: 'You\'ve Won $10,000! Claim Your Prize',
    body: 'Congratulations! You have been selected as the winner of our Halloween sweepstakes.\n\nTo claim your $10,000 prize, please provide your bank details at the link below:\n\nClaim Prize: http://prize-winner.xyz\n\nHurry, offer expires soon!',
    sender_email: 'winner@lottery-prizes.net',
    sender_name: 'Prize Committee',
    indicators: ['Too good to be true', 'Request for bank details', 'Pressure tactics'],
  },
  {
    subject: 'IT Department: Password Reset Required',
    body: 'Hello,\n\nOur system detected that your password expires today. Please reset it immediately using the link below:\n\nReset Password: http://company-it.co/reset\n\nFailure to do so will result in account deactivation.\n\n- IT Support',
    sender_email: 'support@company-it.co',
    sender_name: 'IT Department',
    indicators: ['Fake urgency', 'External domain', 'Impersonation'],
  },
];

const safeTemplates = [
  {
    subject: 'Weekly Team Update - October 14, 2025',
    body: 'Hi Team,\n\nHere are this week\'s updates:\n- Project Alpha is on track\n- Team lunch this Friday at 12pm\n- Please submit your timesheets by EOD Wednesday\n\nLet me know if you have questions.\n\nBest,\nSarah',
    sender_email: 'sarah.johnson@yourcompany.com',
    sender_name: 'Sarah Johnson',
    indicators: [],
  },
  {
    subject: 'Your Order Confirmation #12345',
    body: 'Thank you for your order!\n\nOrder Number: 12345\nTotal: $49.99\nEstimated Delivery: October 18, 2025\n\nYou can track your package at amazon.com/orders\n\nThanks for shopping with us!',
    sender_email: 'orders@amazon.com',
    sender_name: 'Amazon',
    indicators: [],
  },
  {
    subject: 'Meeting Reminder: Project Review Tomorrow',
    body: 'Hi everyone,\n\nJust a reminder that we have our monthly project review tomorrow at 2pm in Conference Room B.\n\nPlease bring your status reports.\n\nSee you there!\nMike',
    sender_email: 'mike.chen@yourcompany.com',
    sender_name: 'Mike Chen',
    indicators: [],
  },
];

export async function generateEmail(isPhishing: boolean, difficulty: number): Promise<EmailData> {
  // Phase 1: Use hardcoded templates
  // Phase 2: Will use Gemini API to generate dynamic emails
  
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === '') {
    // Fallback to templates if no API key
    const templates = isPhishing ? phishingTemplates : safeTemplates;
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    return randomTemplate;
  }

  try {
    // Use Gemini AI (Phase 2 feature)
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const prompt = isPhishing
      ? `Generate a realistic phishing email with Halloween theme.
         Difficulty level: ${difficulty}/5 (1=obvious, 5=very subtle)
         
         Include:
         - Suspicious sender name and email
         - Subject line with urgency or temptation
         - Email body (2-4 sentences)
         - At least one red flag
         
         Return ONLY valid JSON in this format:
         {
           "subject": "...",
           "body": "...",
           "sender_email": "...",
           "sender_name": "...",
           "indicators": ["red flag 1", "red flag 2"]
         }`
      : `Generate a legitimate, safe email (NOT phishing).
         Context: Work, shopping, or personal communication.
         
         Return ONLY valid JSON in this format:
         {
           "subject": "...",
           "body": "...",
           "sender_email": "...",
           "sender_name": "..."
         }`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Extract JSON from markdown code blocks if present
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
    const jsonText = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text;
    
    const emailData = JSON.parse(jsonText);
    return emailData;
  } catch (error) {
    console.error('Error generating email with AI, falling back to templates:', error);
    // Fallback to templates
    const templates = isPhishing ? phishingTemplates : safeTemplates;
    return templates[Math.floor(Math.random() * templates.length)];
  }
}

export async function generateExplanation(challenge: any, isCorrect: boolean): Promise<string> {
  if (isCorrect && challenge.is_phishing) {
    const indicators = challenge.phishing_indicators || ['suspicious elements'];
    return `✅ Correct! This was a phishing email. Red flags: ${indicators.join(', ')}. Always verify sender addresses and never click suspicious links!`;
  } else if (isCorrect && !challenge.is_phishing) {
    return `✅ Correct! This was a legitimate email. It came from a trusted source with no suspicious elements.`;
  } else if (!isCorrect && challenge.is_phishing) {
    const indicators = challenge.phishing_indicators || ['suspicious elements'];
    return `❌ This was actually a phishing email! Watch out for: ${indicators.join(', ')}. Be more careful next time!`;
  } else {
    return `❌ This was a safe email. Don't be too paranoid! It came from a legitimate source.`;
  }
}
