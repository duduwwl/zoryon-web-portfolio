export const WHATSAPP_NUMERO = '5535984259797';
export const WHATSAPP_TEXTO = 'Olá! Vim pelo site da Zoryon Web e quero conversar sobre um projeto.';
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_TEXTO)}`;
export const INSTAGRAM = 'https://instagram.com/zoryonweb';
export const INSTAGRAM_ARROBA = '@zoryonweb';
export const CIDADE = 'Lavras/MG · atendimento remoto em todo o Brasil';

export function whatsappComMensagem(mensagem: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}
