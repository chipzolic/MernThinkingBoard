import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
try {
    const { success } = await ratelimit.limit("my-limit-key"); // If you had authentication you would put the user id here instead of 'my-limit-key'

    if (!success) {
        return res.status(429).json({message: "Too many requests, please try again later."});
    }

    next();
    } catch (error){
    console.log("Rate limit error", error);
    next(error);
    }

};

export default rateLimiter;
