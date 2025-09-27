import { getAccessToken, fetchInbox } from './zoho.js';

export default async function handler(req, res) {
  const { alias } = req.query;
  try {
    const token = await getAccessToken();
    const messages = await fetchInbox(process.env.ZOHO_ACCOUNT_ID, token);
    const filtered = messages.filter(m => (m.toAddress || '').includes(alias));
    res.status(200).json(filtered);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
