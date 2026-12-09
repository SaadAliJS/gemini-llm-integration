import ai from "../config/gemini.js";

export const generateResponse = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                message: "Prompt is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        });

        return res.status(200).json({
            message: "AI response generated successfully",
            response: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};