import twilio from "twilio";

// ✅ Type for function input
type SendSMSInput = {
  to: string;
  message: string;
};

// ✅ Create Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID as string,
  process.env.TWILIO_AUTH_TOKEN as string,
);

/**
 * Send SMS using Twilio
 */
export const sendSMS = async ({ to, message }: SendSMSInput): Promise<any> => {
  try {
    const response = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER as string,
      to,
    });

    return response;
  } catch (error) {
    console.error("❌ SMS sending failed:", error);
    throw error;
  }
};
