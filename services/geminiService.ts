import { GoogleGenAI, Type } from "@google/genai";
import { ResumeData, GeneratedContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateResumeContent = async (data: Partial<ResumeData>, jobTarget?: string): Promise<GeneratedContent> => {
  const prompt = `
    Você é um assistente de carreira especializado em ajudar jovens (16-24 anos) a criar currículos profissionais.
    
    Dados do candidato:
    Nome: ${data.fullName}
    Cidade: ${data.city}
    Educação: ${JSON.stringify(data.education)}
    Experiência Bruta: ${JSON.stringify(data.experience)}
    Habilidades informadas: ${JSON.stringify(data.skills)}
    Objetivo/Vaga Alvo: ${jobTarget || "Primeiro emprego geral ou estágio"}

    TAREFAS:
    1. Crie um Resumo Profissional (2-3 frases) cativante e focado no potencial de aprendizado.
    2. Selecione/Refine até 6 Skills principais (soft skills e hard skills).
    3. Escreva uma Carta de Apresentação curta (max 150 palavras) profissional e humilde.
    4. Para cada experiência listada, melhore a descrição para soar mais profissional. Se não houver experiência, ignore este campo.

    Retorne APENAS JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            cover_letter: { type: Type.STRING },
            enhanced_experiences: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  description: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedContent;
    }
    throw new Error("No content generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Falha ao gerar conteúdo com IA. Tente novamente.");
  }
};

export const analyzeJobMatch = async (resume: ResumeData, jobDescription: string): Promise<{ score: number; suggestions: string[] }> => {
    // Simplified matching for demo
    const prompt = `
      Compare este currículo com a vaga.
      Currículo: ${JSON.stringify(resume)}
      Vaga: ${jobDescription}
      
      Dê uma nota de 0 a 100 e 3 sugestões curtas de melhoria.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER },
                        suggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                }
            }
        });
         if (response.text) {
            return JSON.parse(response.text);
        }
        return { score: 0, suggestions: [] };
    } catch (e) {
        return { score: 0, suggestions: ["Erro ao analisar compatibilidade."] };
    }
}