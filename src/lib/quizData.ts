// Edite aqui os textos e opções do quiz.
export type QuizStep =
  | { kind: "single"; id: number; title: string; options: string[]; tip?: string }
  | { kind: "multi"; id: number; title: string; options: string[]; tip?: string }
  | { kind: "name"; id: number; title: string }
  | { kind: "fact"; title: string; text: string; button: string; plate?: boolean };

export const TOTAL_QUESTIONS = 16;

export const steps: QuizStep[] = [
  { kind: "single", id: 1, title: "¿Cuál es tu objetivo principal?", options: ["Sentirme más liviana", "Tener más energía", "Deshinchar mi cuerpo", "Mejorar mi relación con la comida"] },
  { kind: "single", id: 2, title: "¿Cuál es tu edad?", options: ["18 a 29", "30 a 39", "40 a 49", "50 o más"] },
  { kind: "single", id: 3, title: "¿Cuál es tu estatura?", options: ["Menos de 1,50 m", "Entre 1,50 y 1,60 m", "Entre 1,60 y 1,70 m", "Más de 1,70 m"] },
  { kind: "single", id: 4, title: "¿Cómo te sientes la mayor parte de los días?", options: ["Pesada e hinchada", "Cansada y sin energía", "Bien, pero quiero mejorar", "Con culpa después de comer"] },
  { kind: "single", id: 5, title: "¿Cuántas dietas has intentado?", options: ["Ninguna", "1 o 2", "3 a 5", "Perdí la cuenta 😅"], tip: "La mayoría de las dietas fallan porque son demasiado estrictas para la vida real, no por falta de fuerza de voluntad." },
  { kind: "fact", title: "No es tu culpa.", text: "Cuando una dieta prohíbe todo, el cuerpo y la mente piden lo que falta. Por eso el antojo llega con más fuerza.", button: "Continuar" },
  { kind: "multi", id: 6, title: "¿Qué te pasa cuando haces dieta?", options: ["Paso hambre todo el día", "Tengo antojos fuertes", "Me aburro de comer lo mismo", "Abandono en pocos días", "Me siento sin energía"] },
  { kind: "single", id: 7, title: "¿En qué momento te dan más antojos?", options: ["En la mañana", "En la tarde", "En la noche", "Todo el día"] },
  { kind: "multi", id: 8, title: "¿Qué se te antoja más?", options: ["Dulces y postres", "Pan y harinas", "Snacks salados", "Refrescos", "Comida rápida"] },
  { kind: "single", id: 9, title: "¿Cuántos vasos de agua tomas al día?", options: ["Menos de 2", "2 a 4", "5 a 7", "8 o más"], tip: "Muchas veces lo que sentimos como hambre es sed." },
  { kind: "single", id: 10, title: "¿Cómo es tu desayuno normalmente?", options: ["No desayuno", "Solo café", "Pan o galletas", "Algo con proteína (huevo, yogur, queso)"] },
  { kind: "single", id: 11, title: "¿Cuántas horas duermes por noche?", options: ["Menos de 5", "5 a 6", "7 a 8", "Más de 8"], tip: "Dormir poco aumenta el apetito y los antojos al día siguiente." },
  { kind: "single", id: 12, title: "¿Cuánto te mueves en el día?", options: ["Casi nada", "Camino un poco", "Hago ejercicio 1-2 veces por semana", "Hago ejercicio 3 o más veces"] },
  { kind: "fact", title: "El Plato Ligero", text: "Con esta proporción puedes comer arroz, pan y tortilla sin pasar hambre.", button: "¡Me gusta!", plate: true },
  { kind: "multi", id: 13, title: "¿Qué alimentos NO quieres dejar de comer?", options: ["Arroz", "Pan", "Tortilla o arepa", "Pasta", "Postre", "Café con leche"] },
  { kind: "single", id: 14, title: "¿Cuánto tiempo tienes para cocinar?", options: ["Menos de 15 min", "15 a 30 min", "Más de 30 min", "Casi no cocino"] },
  { kind: "fact", title: "¿Sabías que…?", text: "Pequeños cambios, todos los días, valen más que una dieta extrema que dura una semana.", button: "Continuar" },
  { kind: "single", id: 15, title: "¿Qué te ayudaría más?", options: ["Un menú listo para seguir", "Recetas fáciles y baratas", "Aprender a armar mis platos", "Controlar los antojos"] },
  { kind: "name", id: 16, title: "¿Cómo te llamas?" },
];

export const loadingChecklist = ["Revisando tus respuestas", "Identificando tus mayores desafíos", "Seleccionando las herramientas para ti"];

export const methodIncludes = ["El Plato Ligero", "Plan de inicio de 7 días con menú y lista de compras", "Cambios inteligentes para tus comidas de siempre", "Plan S.O.S. contra los antojos"];
