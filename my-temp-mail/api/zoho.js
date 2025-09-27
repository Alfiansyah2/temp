import fetch from 'node-fetch';

export async function getAccessToken() {
  const params = new URLSearchParams({
    refresh_token: process.env.ZOHO_REFRESH_TOKEN,
    client_id: process.env.ZOHO_CLIENT_ID,
    client_secret: process.env.ZOHO_CLIENT_SECRET,
    grant_type: 'refresh_token'
  });
  const res = await fetch('https://accounts.zoho.com/oauth/v2/token', {
    method: 'POST',
    body: params
  });
  const data = await res.json();
  if (!data.access_token) throw new Error('Zoho token error: ' + JSON.stringify(data));
  return data.access_token;
}

export async function fetchInbox(accountId, token) {
  const res = await fetch(`https://mail.zoho.com/api/accounts/${accountId}/messages/view?folder=Inbox`, {
    headers: { Authorization: `Zoho-oauthtoken ${token}` }
  });
  const data = await res.json();
  return data.data || [];
}
