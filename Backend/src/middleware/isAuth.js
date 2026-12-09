import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "User does not have a token",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.userId;

    return next();
  } catch (error) {
    console.log("isAuth error:", error.message);
    return res.status(401).json({
      message: "Session expired or invalid. Please login again.",
    });
  }
};

export default isAuth;
