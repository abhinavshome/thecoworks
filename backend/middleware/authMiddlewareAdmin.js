import jwt from "jsonwebtoken";

const jwtSecret = process.env.JWT_SECRET || "ThisisSecretKeySkyezFromBackend";

export const verifyAdminToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ success: false, message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.admin = decoded; // { id, role_id }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};
