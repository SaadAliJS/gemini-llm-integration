
import ai from "../config/gemini.js";

export const generateResponse = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt || !prompt.trim()) {
            return res.status(400).json({
                message: "Prompt is required"
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        return res.status(200).json({
            message: "AI response generated successfully",
            response: response.text
        });

    } catch (error) {
        console.error("Gemini Error:", error);

        if (error.status === 429) {
            return res.status(429).json({
                message: "Gemini API quota exceeded. Check your model limits or billing."
            });
        }

        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
};
