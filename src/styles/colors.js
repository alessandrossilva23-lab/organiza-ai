// =====================================================================
// CORES DO APP: paleta, tons de situação e cores dos avatares.
// Para mudar uma cor do app inteiro, edite só este arquivo.
// (Espaçamentos, arredondamentos e fontes ficam em theme.js.)
// =====================================================================

// ---------- Cores ----------
export const cores = {
  // Paleta oficial do projeto
  azulPrincipal: '#1769E0',
  azulEscuro: '#0D47A1',
  azulClaro: '#E8F1FF',
  branco: '#FFFFFF',
  fundo: '#F5F8FF',
  texto: '#263449',
  verde: '#22B982', // usado só em tarefas concluídas

  // Apoio (textos secundários, bordas e estados)
  textoSuave: '#6B7A90',
  borda: '#DCE8FA',
  verdeClaro: '#E3F8F0',
  verdeTexto: '#0F9D6B',
  alerta: '#F5A524',
  alertaClaro: '#FFF3E0',
  alertaTexto: '#E08A00',
  erro: '#E5484D',
  erroClaro: '#FDECEC',

  // Detalhes de interface
  azulSelecionado: '#D5E6FF', // aba ativa da barra inferior
  azulFoco: '#EEF5FF', // fundo do campo de texto em foco
  brancoVidro: 'rgba(255,255,255,0.18)', // fichas sobre fundo azul
  brancoTrilha: 'rgba(255,255,255,0.3)', // trilha da barra de progresso sobre fundo azul
};

// ---------- Tons de situação ----------
// Cada tom resume uma situação: fundo suave, texto e cor forte (barras, bordas).
export const tons = {
  verde: { fundo: cores.verdeClaro, texto: cores.verdeTexto, forte: cores.verde },
  ambar: { fundo: cores.alertaClaro, texto: cores.alertaTexto, forte: cores.alerta },
  vermelho: { fundo: cores.erroClaro, texto: cores.erro, forte: cores.erro },
  azul: { fundo: cores.azulClaro, texto: cores.azulPrincipal, forte: cores.azulPrincipal },
};

// Cores dos avatares (a cor de cada pessoa é sempre a mesma, calculada pelo nome).
export const coresAvatar = [cores.azulPrincipal, cores.verde, cores.alerta, cores.erro, cores.azulEscuro];
