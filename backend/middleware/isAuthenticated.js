import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies?.biscuit;
    if (!token) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    if (!decode || !decode.userId) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.id = decode.userId;
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default isAuthenticated;