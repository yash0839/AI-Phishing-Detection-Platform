const scanUrl = require("../services/urlScanner");

const scanWebsite = async (req,res)=>{
    try{
        const { url }= req.body;

        if(!url || typeof url !== "string" || !url.trim()){
            return res.status(400).json({
                success: false,
                message: "please provide a URL",
            });
        }

        const result = scanUrl(url.trim());

         return res.status(200).json({
      success: true,
      message: "URL scan completed.",
      result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || "Unable to scan URL.",
    });
  }
};

module.exports = { scanWebsite };
    