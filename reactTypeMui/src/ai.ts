import { HfInference } from '@huggingface/inference'

export async function listAvailableModels() {
    const response = await fetch("https://huggingface.co/api/models", {
        headers: { Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}` }
    });
    const models = await response.json();
    
    // Log the top 10 model IDs
    return (models.slice(0, 10).map((m:any) => m.id));
    /**
     * only working models are :
     * Qwen/Qwen3-Coder-Next
     * moonshotai/Kimi-K2.5
     */
}

export async function AskModel(modelName:string,prumptString:string){
    try {
        const response = await hf.chatCompletion({
            model: modelName, // This model is verified for the chat API
            messages: [
                { role: "system", content: `${prumptString}.` },
            ],
            max_tokens: 1024,
        });
        return response.choices[0].message.content;
    } catch (err:any) {
        console.error(err.message);
    }
}

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`
const hf = new HfInference(import.meta.env.VITE_HF_TOKEN)

export async function getRecipeFromMistral(ingredientsArr:string[]) {
    // Check if ingredientsArr is undefined, null, or not an array

    if (!ingredientsArr || !Array.isArray(ingredientsArr)) {
        console.error("No ingredients provided or invalid format");
        return "Please provide a valid list of ingredients.";
    }

    const ingredientsString = ingredientsArr.join(", ");
    try {
        const response = await hf.chatCompletion({
            model: "Qwen/Qwen2.5-7B-Instruct",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredientsString}. Please give me a recipe!` },
            ],
            max_tokens: 1024,
        });
        return response.choices[0].message.content;
    } catch (err:any) {
        console.error(err.message);
    }
}


