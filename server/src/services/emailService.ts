import { BrevoClient } from "@getbrevo/brevo";
import env from "../config/env.js";

const brevo = new BrevoClient({
    apiKey: env.BREVO_API_KEY,
});

interface SendEmailOptions {
    to: string;
    subject: string;
    htmlContent: string;
    textContent: string;
}

const sendEmail = async ({
    to,
    subject,
    htmlContent,
    textContent,
}: SendEmailOptions): Promise<void> => {
    try {
        await brevo.transactionalEmails.sendTransacEmail({
            sender: {
                name: env.BREVO_SENDER_NAME,
                email: env.BREVO_SENDER_EMAIL,
            },
            to: [{ email: to }],
            subject,
            htmlContent,
            textContent,
        });
    } catch (error: any) {
        // Log the exact HTTP status and body returned by Brevo
        console.error("Brevo API Error:", {
            status: error?.statusCode || error?.status,
            body: error?.body || error?.message,
        });
        throw error;
    }
};


export default sendEmail;