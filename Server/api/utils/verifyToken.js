import jwt from "jsonwebtoken";

export const tokenValidation = async (req, res, next) => {
  const token = req.signedCookies["access-token"];
  if (!token) {
    return res.status(401).send("Unauthorized Access!!");
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = { id: decoded.id, email: decoded.email };
    next();
  } catch (error) {
    console.error(error);
    res.status(401).send("Unauthorized Access!!");
  }
};
