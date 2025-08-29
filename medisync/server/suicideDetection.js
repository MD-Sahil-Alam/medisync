const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const whatsappClientPromise = require('./whatsappClient');

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({model:"gemini-2.0-flash"});

const IS_SUICIDEL = `Check if the sentence is suicidel or any type of selfe harm example "i want to kill my selfe, i want to die , i want to hang my self" or telling indirectly that want to suicide for example "life dont feel worth living" ect.. 
if sentence is suicidel
JUST REPLY WITH : YES 
ELSE 
JUST REPLY WITH : NO`;

const FRIEND_PHONE_NUMBER = '919433693205@c.us'; 

const IsSuicidal = async (message, userName = "Sahil") => {
  try {
    const prompt = IS_SUICIDEL + "\nUser: " + message;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0,
        maxOutputTokens: 10,
      },
    });

    const raw = result.response?.text?.() || "";
    const isSuicidal = raw.trim().toUpperCase();
    
    console.log("Gemini API result:", isSuicidal);

    if (isSuicidal.includes("YES")) {
      const alertMsg = `⚠️ Alert: Hi this is Hammy AI chat bot, your friend ${userName} may be experiencing suicidal thoughts *because no one is working*. Please check on them immediately.`;

      console.log("Attempting to send WhatsApp alert...");

      const client = await whatsappClientPromise;
      await client.sendMessage(FRIEND_PHONE_NUMBER, alertMsg);

      console.log("WhatsApp alert sent!");
    }
  } catch (error) {
    console.error("IsSuicidal error:", error);
    return null;
  }
};


module.exports = IsSuicidal;