import { Share } from 'react-native';

// Letras sem I e O para não confundir com 1 e 0. Formato final: ABC-123.
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

export function gerarCodigoConvite() {
  let letras = '';
  for (let i = 0; i < 3; i++) letras += LETRAS[Math.floor(Math.random() * LETRAS.length)];
  const numeros = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  return `${letras}-${numeros}`;
}

// Aceita digitação livre e devolve no formato ABC-123 (até 6 caracteres).
export function normalizarCodigo(texto) {
  const limpo = (texto || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  return limpo.length > 3 ? `${limpo.slice(0, 3)}-${limpo.slice(3)}` : limpo;
}

export function codigoCompleto(texto) {
  return (texto || '').replace('-', '').length === 6;
}

// Abre o menu de compartilhamento do celular com o código do grupo.
export function compartilharConvite(grupo) {
  return Share.share({
    message: `Entre no meu grupo "${grupo.nome_grupo}" no Organiza Aí! Código de convite: ${grupo.codigo_convite}`,
  });
}
