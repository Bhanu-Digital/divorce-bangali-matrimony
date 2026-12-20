export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });
  }

  return res.status(401).json({
    success: false,
    authorized: false,
    message: "Admin authentication is not configured yet."
  });
}
