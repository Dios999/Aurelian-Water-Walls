export function quoteConfirmationTemplate(name: string) {
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#171412">
      <h2>Thank you, ${name}</h2>
      <p>We received your quote request for an architectural water wall fountain.</p>
      <p>Our studio will review your project details and reach out with next steps shortly.</p>
      <p>Aurelian Water Walls</p>
    </div>
  `;
}

export function quoteAdminTemplate(payload: Record<string, string>) {
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#171412">
      <h2>New Quote Request</h2>
      <pre>${JSON.stringify(payload, null, 2)}</pre>
    </div>
  `;
}

export function bookingConfirmationTemplate(name: string, date: string, time: string) {
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.6;color:#171412">
      <h2>Your consultation is booked, ${name}</h2>
      <p>Your design consultation request has been received for <strong>${date}</strong> at <strong>${time}</strong>.</p>
      <p>We will follow up with any pre-call details if needed.</p>
      <p>Aurelian Water Walls</p>
    </div>
  `;
}
