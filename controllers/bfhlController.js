const {
    generateFibonacci,
    getPrimes,
    getLCM,
    getHCF
  } = require("../utils/mathUtils");
  
const { getAIResponse } = require("../utils/aiUtils");

  exports.handleBFHL = async(req, res, next) => {
    try {
      const body = req.body;
      const keys = Object.keys(body);
  
      if (keys.length !== 1) {
        return res.status(400).json({
          is_success: false,
          official_email: process.env.OFFICIAL_EMAIL,
          message: "Exactly one key is required"
        });
      }
  
      const key = keys[0];
      let result;
  
      switch (key) {
        case "fibonacci":
          result = generateFibonacci(body[key]);
          break;
      
        case "prime":
          result = getPrimes(body[key]);
          break;
      
        case "lcm":
          result = getLCM(body[key]);
          break;
      
        case "hcf":
          result = getHCF(body[key]);
          break;
      
          case "AI":
            try {
              result = await getAIResponse(body[key]);
            } catch (e) {
              return res.status(503).json({
                is_success: false,
                official_email: process.env.OFFICIAL_EMAIL,
                message: "AI service temporarily unavailable"
              });
            }
            break;
          
      
        default:
          return res.status(400).json({
            is_success: false,
            official_email: process.env.OFFICIAL_EMAIL,
            message: "Invalid key"
          });
      }
      
  
      res.status(200).json({
        is_success: true,
        official_email: process.env.OFFICIAL_EMAIL,
        data: result
      });
  
    } catch (error) {
      next(error);
    }
  };
  