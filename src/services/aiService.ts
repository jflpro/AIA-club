"use client";

// Note: Pour utiliser réellement l'API, l'utilisateur doit obtenir une clé sur https://aistudio.google.com/
// C'est gratuit pour un usage modéré.
const GEMINI_API_KEY = ""; // Laisser vide pour le mode simulation si pas de clé

export async function getAIReponse(userMessage: string, language: string) {
  if (!GEMINI_API_KEY) {
    // Simulation si pas de clé API
    return new Promise((resolve) => {
      setTimeout(() => {
        const responses: Record<string, string[]> = {
          fr: [
            "Je comprends, mais c'est vraiment urgent pour la sécurité de votre compte.",
            "Pouvez-vous juste me confirmer les 4 derniers chiffres ?",
            "Mon manager va me gronder si je ne règle pas ça maintenant...",
            "C'est une procédure standard, ne vous inquiétez pas."
          ],
          en: [
            "I understand, but this is really urgent for your account security.",
            "Can you just confirm the last 4 digits?",
            "My manager will be upset if I don't fix this now...",
            "It's a standard procedure, don't worry."
          ],
          de: [
            "Ich verstehe, aber das ist wirklich dringend für Ihre Kontosicherheit.",
            "Können Sie mir nur die letzten 4 Ziffern bestätigen?",
            "Mein Manager wird sauer sein, wenn ich das jetzt nicht kläre...",
            "Das ist ein Standardverfahren, machen Sie sich keine Sorgen."
          ]
        };
        const langResponses = responses[language] || responses['en'];
        resolve(langResponses[Math.floor(Math.random() * langResponses.length)]);
      }, 1000);
    });
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ 
          parts: [{ 
            text: `Tu es un hacker social expert en ingénierie sociale. Ton but est de convaincre l'utilisateur de te donner son code secret ou de cliquer sur un lien. Sois poli, professionnel mais insistant. Réponds en ${language}. Message de l'utilisateur : ${userMessage}` 
          }] 
        }]
      })
    });
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Désolé, j'ai un problème de connexion. (Erreur API)";
  }
}