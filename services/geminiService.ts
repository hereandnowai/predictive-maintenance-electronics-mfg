
import { GoogleGenAI, Type } from "@google/genai";
import { Machine, SensorDataPoint } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    likelyCause: {
      type: Type.STRING,
      description: "A concise summary of the most probable root cause of the issue.",
    },
    recommendedActions: {
      type: Type.ARRAY,
      description: "A list of 2-4 clear, actionable steps for a maintenance technician.",
      items: { type: Type.STRING },
    },
    confidenceScore: {
      type: Type.NUMBER,
      description: "A confidence score (from 0.0 to 1.0) for this analysis.",
    },
  },
  required: ["likelyCause", "recommendedActions", "confidenceScore"],
};

export const getRootCauseAnalysis = async (machine: Machine) => {
  const latestData = machine.sensorData[machine.sensorData.length - 1];

  const prompt = `
    An electronics manufacturing machine is showing anomalous readings. Analyze the following data and provide a root cause analysis.
    
    Machine Type: ${machine.type}
    Machine Name: ${machine.name}
    
    Current Sensor Readings:
    - Vibration: ${latestData.vibration} mm/s (Normal range: 2-4 mm/s)
    - Temperature: ${latestData.temperature}°C (Normal range: 60-70°C)
    - Voltage: ${latestData.voltage}V (Normal range: 217.5-222.5V)
    - Current: ${latestData.current}A (Normal range: 15-17A)

    Based on this data, provide a likely root cause, a set of recommended actions for a technician, and a confidence score for your analysis. Be specific to the machine type. For example, high vibration in an SMT machine could be a loose component feeder, while in a reflow oven it might be a fan imbalance.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.5,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error fetching root cause analysis from Gemini:", error);
    // Provide a fallback error response
    return {
        likelyCause: "Analysis Failed",
        recommendedActions: ["Could not connect to AI service.", "Please check network and API key.", "Perform a manual inspection of the machine."],
        confidenceScore: 0.0
    };
  }
};
