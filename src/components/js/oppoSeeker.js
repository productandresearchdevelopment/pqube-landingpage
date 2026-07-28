export async function sendToOpposeeker({ client, message, name, email, phone, subject }) {
  const API_URL = 'https://api.qifess.id/api/v1/producthub/oppo-seeker/public';
  const API_KEY = '7ntGUz21Kh0zLOOXJxgdAXUWlECKYlbMzbUnXtwcLzCRjXheV2voXdE0gjHlsMXfqh7OcddVj9dnzSKV03NmjjFxevMTsTCs';

  const qifessPayload = {
    client: client || "",
    company_id: "d33f2dec-2b78-4170-a6e8-3e181665c531",
    description: message || "",
    name: subject || "Partnership / Collaboration",
    notes: `Contact Details:\nName: ${name || ""}\nEmail: ${email || ""}\nPhone: ${phone || "-"}`,
    source: "landing page protectqube",
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-KEY': API_KEY,
      },
      body: JSON.stringify(qifessPayload),
    });
    if (!response.ok) {
      await response.text();
      throw new Error('Failed to send to Oppo Seeker');
    }
    return await response.json();
  } catch (error) {
    return { error: error.message };
  }
}
