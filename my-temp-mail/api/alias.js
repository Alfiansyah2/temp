export default async function handler(req, res) {
  const alias = Math.random().toString(36).slice(2, 10) + '@' + process.env.DOMAIN;
  // Optional: simpan alias di DB eksternal kalau perlu
  res.status(200).json({ alias });
}
