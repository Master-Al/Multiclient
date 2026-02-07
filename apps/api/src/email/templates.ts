export const templates = {
  welcome: (name: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>Welcome, ${name}</h2>
      <p>Your workspace is ready. Log in to start configuring modules.</p>
    </div>
  `,
  subscriptionActivated: (plan: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>Subscription Active</h2>
      <p>Your plan <strong>${plan}</strong> is now active.</p>
    </div>
  `,
  payrollGenerated: (period: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>Payroll Generated</h2>
      <p>Payroll for ${period} has been generated and is ready for approval.</p>
    </div>
  `,
  bookingConfirmation: (name: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>Booking Confirmed</h2>
      <p>Your booking for ${name} is confirmed.</p>
    </div>
  `,
  invoiceIssued: (invoiceId: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>Invoice Issued</h2>
      <p>Invoice ${invoiceId} has been issued.</p>
    </div>
  `,
  passwordReset: (token: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>Password Reset</h2>
      <p>Use this token to reset your password: ${token}</p>
    </div>
  `,
  systemAlert: (message: string) => `
    <div style="font-family:Arial,sans-serif">
      <h2>System Alert</h2>
      <p>${message}</p>
    </div>
  `
};
