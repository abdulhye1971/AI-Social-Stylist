import { GoogleGenAI, Modality, Type } from "@google/genai";
import { STYLES } from '../constants';
import type { GeneratedImageData, StyleDefinition } from "../types";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const dataUrlToBlob = (dataUrl: string): { data: string; mimeType: string } => {
    const parts = dataUrl.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'application/octet-stream';
    const base64Data = parts[1];
    return { data: base64Data, mimeType };
};

const generateCaptionForImage = async (base64ImageData: string, mimeType: string, styleName: string): Promise<{ caption: string; hashtags: string[] }> => {
    const prompt = `Analyze this image, which has a "${styleName}" aesthetic. Generate a short, catchy social media caption and exactly 5 relevant, trending hashtags. The caption should be 1-2 sentences.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: base64ImageData,
                        mimeType: mimeType,
                    },
                },
                {
                    text: prompt,
                },
            ],
        },
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    caption: { type: Type.STRING, description: "A short, catchy social media caption for the image." },
                    hashtags: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: "An array of 5 relevant and trending hashtags."
                    },
                },
                required: ['caption', 'hashtags'],
            },
        },
    });

    try {
        const jsonString = response.text;
        return JSON.parse(jsonString);
    } catch (e) {
        console.error("Failed to parse JSON response for caption:", e);
        // Fallback in case of parsing error
        return {
            caption: "A stunning new look, ready for the spotlight!",
            hashtags: ["AIArt", "StyleTransformation", "NewProfilePic", "Gemini", "InstaGood"],
        };
    }
};

const generateSingleStyledItem = async (originalImage: string, style: StyleDefinition): Promise<GeneratedImageData> => {
    // 1. Generate the styled image
    const { data: originalData, mimeType: originalMimeType } = dataUrlToBlob(originalImage);

    const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                {
                    inlineData: {
                        data: originalData,
                        mimeType: originalMimeType,
                    },
                },
                {
                    text: style.prompt,
                },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    let generatedImageData: string | null = null;
    let generatedMimeType = 'image/png'; // Default MIME type

    for (const part of imageResponse.candidates[0].content.parts) {
      if (part.inlineData) {
        generatedImageData = part.inlineData.data;
        generatedMimeType = part.inlineData.mimeType;
        break;
      }
    }

    if (!generatedImageData) {
        throw new Error(`No image data found in response for style: ${style.name}`);
    }

    // 2. Generate caption and hashtags for the newly created image
    const { caption, hashtags } = await generateCaptionForImage(generatedImageData, generatedMimeType, style.name);

    // 3. Return the complete object
    return {
        id: `${style.name}-${Date.now()}`,
        src: `data:${generatedMimeType};base64,${generatedImageData}`,
        styleName: style.name,
        caption: caption,
        hashtags: hashtags,
    };
};

export const generateStyledImagesAndCaptions = async (base64Image: string): Promise<GeneratedImageData[]> => {
    const promises = STYLES.map(style => generateSingleStyledItem(base64Image, style));
    const results = await Promise.all(promises);
    return results;
};
