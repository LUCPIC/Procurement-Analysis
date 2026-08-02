import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeTenderCompliance = async (tenderDescription: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Act as a Senior Quantity Surveyor and Procurement Specialist.
      Analyze the following construction tender scope description against RICS (Royal Institution of Chartered Surveyors) best practices and general FIDIC contract principles.
      
      Identify:
      1. Potential ambiguity in scope.
      2. Missing key performance indicators (KPIs).
      3. Three specific questions to ask the bidder for clarification.
      
      Tender Scope: "${tenderDescription}"
      
      Format the response in clean Markdown with headers.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating analysis. Please check your API key.";
  }
};

export const assessProjectRisks = async (projectDetails: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Act as a Construction Risk Manager utilizing PMI (Project Management Institute) standards.
      Based on the project details below, identify 3 critical execution risks.
      For each risk, provide:
      - Risk Title
      - Potential Impact (Cost/Schedule)
      - Recommended Mitigation Strategy
      
      Project Details: "${projectDetails}"
      
      Format as a JSON array of objects with keys: title, impact, mitigation. 
      Return ONLY the JSON string, no markdown code blocks.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return response.text || "[]";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "[]";
  }
};

export const generateClaimDraft = async (incidentDescription: string, contractType: string): Promise<string> => {
  try {
    const model = 'gemini-3-pro-preview'; // Utilizing a stronger model for complex drafting
    const prompt = `
      Act as a Contract Administrator.
      Draft a formal Notice of Claim letter.
      
      Context:
      - Contract Type: ${contractType}
      - Incident: ${incidentDescription}
      
      The letter should be professional, cite relevant typical clauses (e.g., Clause 20.1 for FIDIC), and reserve rights for extension of time and additional costs. Keep it concise but legally sound.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Draft generation failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating claim draft.";
  }
};

export const analyzePerformanceIndexes = async (projectData: any, costData: any, scheduleData: any, riskData: any): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      Act as an AI Project Controls Manager specializing in Earned Value Management (EVM).
      Analyze the following project parameters:
      
      User Perceived Project Status:
      CPI: ${projectData.cpi}, SPI: ${projectData.spi}, Completion: ${projectData.completion}%
      
      Cost Data (Items with variance):
      ${JSON.stringify(costData.filter((c: any) => c.variance < 0))}
      
      Schedule Data (Tasks behind schedule / negative float):
      ${JSON.stringify(scheduleData.filter((s: any) => s.float < 0 || (s.progress < 100 && new Date(s.finish) < new Date())))}
      
      Major Risks:
      ${JSON.stringify(riskData.slice(0, 3))}
      
      Task:
      Based on the underlying data, the "Perceived" CPI and SPI may not reflect the true state of the project because hidden risks, negative float, and forecasted variances often paint a different picture. 
      Calculate a "True AI-Analysed" CPI and SPI based on these factors.
      Generate a realistic JSON summary comparing User Perceived vs AI Analysed indexes, and provide insights.

      Return ONLY a JSON object with this exact structure:
      {
        "aiCpi": 0.85,
        "aiSpi": 0.90,
        "discrepancyExplanation": "Explanation of why the AI sees the project differently than the raw top-level numbers.",
        "keyDrivers": ["Driver 1", "Driver 2"],
        "recommendations": ["Recommendation 1", "Recommendation 2"]
      }
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "{}";
  }
};

export const analyzeProjectData = async (fileDataList: {name: string, size: number, type: string, preview?: string}[]): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const filesContext = fileDataList.map(f => `- ${f.name} (Size: ${Math.round(f.size/1024)}KB) ${f.preview ? `\nContent Preview:\n${f.preview.substring(0, 500)}` : ''}`).join('\n');
    
    const prompt = `
      Act as an AI Project Control Director analyzing uploaded EPC project data.
      The user has uploaded the following files (could be schedules, 3D BIM models, contracts, change orders, bonds, or insurance provisions):
      
      ${filesContext}
      
      Analyze these documents according to EPC industry standards. Generate a realistic JSON summary of the project status, key metrics, and insights derived from these files.
      
      Return ONLY a JSON object with this exact structure (no markdown formatting):
      {
        "metrics": [
           { "label": "Total Contract Value", "value": 15000000, "unit": "$" },
           { "label": "Schedule Variance", "value": -12, "unit": "Days" },
           { "label": "Total Change Orders", "value": 4, "unit": "Items" },
           { "label": "Insurance Coverage Adequacy", "value": 85, "unit": "%" }
        ],
        "risks": [
           { "category": "Schedule", "description": "Delay in steel delivery", "impact": "High" }
        ],
        "insights": [
           "String summary of an insight found."
        ],
        "chartData": [
           { "name": "Design", "planned": 100, "actual": 90 },
           { "name": "Procurement", "planned": 80, "actual": 60 },
           { "name": "Construction", "planned": 40, "actual": 45 }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return response.text || "{}";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "{}";
  }
};
