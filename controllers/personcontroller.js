const portfolio = require('../models/portfolio')
const Fund = require("../models/fundschema");
const axios = require("axios");


exports.portfolio = async(req,res)=>{
      console.log('inside add controller');
    const userId = req.payload
    console.log("userid " , userId);
    const{schemacode,units,purchasedate,createddate} = req.body
    console.log('values from FE for portfolio');
    console.log(schemacode,units,purchasedate,createddate);
    try {
        const existingRecipe =  await portfolio.findOne({userid:userId, schemacode:schemacode})
        if(existingRecipe){
            res.status(409).json(' already exist portfolio')
        }else{
            console.log(' portfolio not exist');
            const newportfolio = new portfolio({
                 userid:userId,
    schemacode:schemacode, 
    units:units,
     purchasedate:purchasedate,
creatat:createddate})
            await newportfolio.save()
            res.status(201).json(' fund  added to portfoilo successfully')

            
        }
        
    } catch (error) {
        res.status(401).json('something happened ')
    }
    
    
    
    
}
const axios = require("axios");

exports.importFunds = async (req, res) => {
    console.log('inside imporrt funds');
    
  try {
    // Fetch from external API
    const response = await axios.get("https://api.mfapi.in/mf");
    console.log('response inside import fudsn');
    console.log(response);
    
    
    console.log(response.data);
    
    const funds = response.data;

    if (!Array.isArray(funds)) {
      return res.status(500).json({ success: false, message: "Invalid response from MF API" });
    }

    for (const f of funds) {
      await Fund.updateOne(
        { schemeCode: f.schemeCode }, 
        { $set: f },
        { upsert: true }
      );
    }

    res.json({ success: true, message: "Funds imported successfully", count: funds.length });
  } catch (error) {
    console.error("Error importing funds:", error.message);
    res.status(500).json({ success: false, message: "Failed to import funds", error: error.message });
  }
};

exports.getPortfolioValue = async (req, res) => {
  try {
    const userId = req.user.id;

    const holdings = await Portfolio.find({ userId });

    if (!holdings.length) {
      return res.json({ success: true, data: { totalInvestment: 0, currentValue: 0, profitLoss: 0, profitLossPercent: 0, holdings: [] } });
    }

    let totalInvestment = 0;
    let currentValue = 0;
    let asOnDate = null;
    let enrichedHoldings = [];

    for (let h of holdings) {
      const fund = await Fund.findOne({ schemeCode: h.schemeCode });

      const resp = await axios.get(`https://api.mfapi.in/mf/${h.schemeCode}`);
      const navData = resp.data.data[0]; 
      const currentNav = parseFloat(navData.nav);
      const navDate = navData.date;

      if (!asOnDate) asOnDate = navDate;

      const investment = h.units * h.purchaseNav;
      const current = h.units * currentNav;

      totalInvestment += investment;
      currentValue += current;

      enrichedHoldings.push({
        schemeCode: h.schemeCode,
        schemeName: fund?.schemeName || "Unknown",
        units: h.units,
        purchaseNav: h.purchaseNav,
        currentNav,
        investment,
        current,
        profitLoss: current - investment,
        profitLossPercent: ((current - investment) / investment) * 100
      });
    }

    const profitLoss = currentValue - totalInvestment;
    const profitLossPercent = (profitLoss / totalInvestment) * 100;

    res.json({
      success: true,
      data: {
        totalInvestment,
        currentValue,
        profitLoss,
        profitLossPercent,
        asOn: asOnDate,
        holdings: enrichedHoldings
      }
    });
  } catch (error) {
    console.error("Error calculating portfolio value:", error.message);
    res.status(500).json({ success: false, message: "Failed to calculate portfolio value", error: error.message });
  }
};

