import ratelimit from "../config/upStash.js";

const rateLimiter = async (req, res, next) => {
  try {
    const { success } = await ratelimit.limit(req.ip);
    if (!success) {
      return res
        .status(429)
        .json({ error: "Too many requests. Please try again later." });
    }
    next();
  } catch (error) {
    console.error("Error in rate limiter middleware:", error);
    res.status(500).json({ error: "Internal server error" });
    next(error);
  }
};

export default rateLimiter;
