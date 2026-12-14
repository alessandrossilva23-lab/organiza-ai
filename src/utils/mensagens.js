// =====================================================================
// MENSAGENS: monta os avisos de sucesso e erro mostrados nas telas.
// Um aviso é sempre { tipo: 'sucesso' | 'erro', texto }.
// =====================================================================

export const avisoSucesso = (texto) => ({ tipo: 'sucesso', texto });
export const avisoErro = (texto) => ({ tipo: 'erro', texto });

export const avisoCamposInvalidos = () => avisoErro('Corrija os campos destacados.');

// Transforma o retorno de um serviço ({ ok, mensagem }) em aviso.
export const avisoDoResultado = (resultado) =>
  resultado.ok ? avisoSucesso(resultado.mensagem) : avisoErro(resultado.mensagem);

// Usado enquanto a tela ainda não está ligada ao banco (pré-visualização).
export const avisoSemServico = () =>
  avisoSucesso('Campos válidos! A gravação no banco será ligada nas próximas etapas.');
