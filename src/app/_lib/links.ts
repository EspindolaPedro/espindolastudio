export const WHATSAPP_NUMBER = "5567991593756";

export const whatsapp = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_BUDGET = whatsapp("Olá, venho do site e gostaria de solicitar um orçamento.");

export const INSTAGRAM_URL = "https://www.instagram.com/eupedroespindola/";
