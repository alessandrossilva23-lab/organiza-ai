// =====================================================================
// MEDIDAS E TEXTOS DO APP: espaçamentos, arredondamentos, sombras e fontes.
// (As cores ficam em colors.js.)
// =====================================================================
import { cores } from './colors';

// ---------- Medidas ----------
export const espacamento = { pp: 4, p: 8, m: 16, g: 24, gg: 32 };
export const raio = { campo: 14, cartao: 24, pilula: 999 };

export const sombra = {
  shadowColor: cores.azulEscuro,
  shadowOpacity: 0.07,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 2,
};

// Base de todo cartão branco do app.
export const cartaoBase = {
  backgroundColor: cores.branco,
  borderRadius: raio.cartao,
  borderWidth: 1,
  borderColor: cores.borda,
  padding: espacamento.m,
  ...sombra,
};

// ---------- Textos ----------
export const fonte = {
  titulo: { fontSize: 22, fontWeight: '800', color: cores.texto },
  subtitulo: { fontSize: 16, fontWeight: '700', color: cores.texto },
  corpo: { fontSize: 14, color: cores.textoSuave, lineHeight: 20 },
  rotulo: { fontSize: 14, fontWeight: '700', color: cores.texto },
  pequeno: { fontSize: 12, color: cores.textoSuave },
};
