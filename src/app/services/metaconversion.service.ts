
export const sendMetaConversionEvent = async (data: { name: string, email: string, phone: string }) => {
  const API_VERSION = 'v14.0';  
  const PIXEL_ID = "1026892322634573";
  const ACCESS_TOKEN = "EAASzU5usMSgBOxZCGozSbKAQFcHjxZAfsAKS5vgqH9f0xsJhNWXLOs6nDTJ8gLoSescoZAYDCTHx4S4uZBsZCBS8ZAUWMZBYsTG3PJ9sGDodw0oc87QeUkGUUtNedvDvWw9eV45QwUQaxZBUV3YA72GXDrn5OKDLLRycEJJaMZBq9hbrHA4WDjaGxFLLtKQbxQJ2uCAZDZD";

  const url = `https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;

  const sha256 = async (str: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(str.trim().toLowerCase()); // normalize
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const [hashedEmail, hashedPhone, hashedName] = await Promise.all([
    sha256(data.email),
    sha256(data.phone),
    sha256(data.name),
  ]);

  const payload = {
    data: [
      {
        event_name: 'Lead',
        event_time: Math.floor(Date.now() / 1000),
        user_data: {
          em: hashedEmail,
          ph: hashedPhone,
          fn: hashedName,
        },
        action_source: 'website',
      },
    ],
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Error sending event to Meta Conversion API');
  }

  return response.json();
};
