// File 6: Notification service (contains null dereference bug)

interface NotificationConfig {
  emailEnabled: boolean;
  smsEnabled: boolean;
  slackWebhook?: string;
  emailFrom?: string;
}

interface NotificationResult {
  channel: string;
  success: boolean;
  messageId?: string;
  error?: string;
}

export async function sendOrderNotification(
  orderId: string,
  customerEmail: string,
  config: NotificationConfig
): Promise<NotificationResult[]> {
  const results: NotificationResult[] = [];

  if (config.emailEnabled) {
    // BUG: Null dereference. config.emailFrom is optional (could be undefined),
    // but it is used directly without a null check. If emailFrom is not set,
    // this will pass undefined to sendEmail, which will crash or send a broken email.
    const emailResult = await sendEmail(
      config.emailFrom,  // Could be undefined! No null check.
      customerEmail,
      `Order ${orderId} confirmed`,
      `Your order ${orderId} has been confirmed.`
    );
    results.push({ channel: "email", ...emailResult });
  }

  if (config.smsEnabled) {
    const smsResult = await sendSms(
      customerEmail,  // Using email as phone lookup key
      `Order ${orderId} confirmed`
    );
    results.push({ channel: "sms", ...smsResult });
  }

  if (config.slackWebhook) {
    const slackResult = await postToSlack(
      config.slackWebhook,
      `New order: ${orderId}`
    );
    results.push({ channel: "slack", ...slackResult });
  }

  return results;
}

async function sendEmail(
  from: string,
  to: string,
  subject: string,
  body: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  // Simulated email sending
  if (!from || !to) {
    return { success: false, error: "Missing from or to address" };
  }
  return { success: true, messageId: `msg-${Date.now()}` };
}

async function sendSms(
  phoneOrEmail: string,
  message: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  return { success: true, messageId: `sms-${Date.now()}` };
}

async function postToSlack(
  webhookUrl: string,
  message: string
): Promise<{ success: boolean; error?: string }> {
  return { success: true };
}
