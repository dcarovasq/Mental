import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenAI({ apiKey: API_KEY });

export interface AnalysisResult {
  title: string;
  subtitle: string;
  objective: string;
  methodology: {
    type: string;
    details: string;
    tags: string[];
  };
  sample: {
    title: string;
    description: string;
  };
  results: {
    points: { id: string; text: string }[];
  };
  stats: {
    theories: number;
    citations: number;
    categories: number;
    confidence: number;
  };
  mindMap: {
    centralNode: string;
    branches: {
      id: string;
      label: string;
      color: string;
    }[];
  };
}

export async function analyzePDF(file: File): Promise<AnalysisResult> {
  if (!API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  // Convert File to base64
  const base64Data = await new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(",")[1]);
    reader.readAsDataURL(file);
  });

  const prompt = `
    Analiza este artículo académico y devuelve un objeto JSON estructurado con la siguiente información:
    {
      "title": "Un título académico impactante para el análisis",
      "subtitle": "Un resumen de una línea sobre qué se escaneó (ej: Resultados tras el escaneo de [Nombre del Paper])",
      "objective": "El objetivo principal de la investigación",
      "methodology": {
        "type": "CUALITATIVA o CUANTITATIVA",
        "details": "Breve descripción del diseño metodológico",
        "tags": ["Tag1", "Tag2"]
      },
      "sample": {
        "title": "Ej: 42 Artículos",
        "description": "Breve descripción del corpus o muestra"
      },
      "results": {
        "points": [
          {"id": "01", "text": "Resultado clave 1"},
          {"id": "02", "text": "Resultado clave 2"}
        ]
      },
      "stats": {
        "theories": 7,
        "citations": 156,
        "categories": 12,
        "confidence": 98
      },
      "mindMap": {
        "centralNode": "Concepto Central",
        "branches": [
          {"id": "b1", "label": "Rama 1", "color": "bg-primary-container"},
          {"id": "b2", "label": "Rama 2", "color": "bg-secondary-container"},
          {"id": "b3", "label": "Rama 3", "color": "bg-tertiary-mint"},
          {"id": "b4", "label": "Rama 4", "color": "bg-quaternary-orange"}
        ]
      }
    }
  `;

  const pdfPart = {
    inlineData: {
      data: base64Data,
      mimeType: "application/pdf",
    },
  };

  const textPart = {
    text: prompt,
  };

  const response = await genAI.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts: [pdfPart, textPart] },
  });

  const text = response.text || "";
  
  // Clean JSON response (remove markdown if present)
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("No se pudo parsear el resultado de la IA");
  
  return JSON.parse(jsonMatch[0]) as AnalysisResult;
}
