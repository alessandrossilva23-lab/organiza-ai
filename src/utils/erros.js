// =====================================================================
// ERROS: traduz as mensagens técnicas do Supabase para o usuário.
// Os códigos em MAIÚSCULAS (CODIGO_INVALIDO...) vêm das funções do banco
// (supabase/schema.sql).
// =====================================================================

const POR_CODIGO = {
  invalid_credentials: 'E-mail ou senha incorretos.',
  user_already_exists: 'Este e-mail já está cadastrado.',
  email_exists: 'Este e-mail já está cadastrado.',
  email_not_confirmed: 'Confirme seu e-mail antes de entrar. Veja a caixa de entrada.',
  weak_password: 'Senha fraca. Use pelo menos 6 caracteres.',
  over_request_rate_limit: 'Muitas tentativas. Aguarde um pouco e tente de novo.',
  over_email_send_rate_limit: 'Muitos e-mails enviados. Aguarde um pouco e tente de novo.',
  '23503': 'Algum dado informado não existe mais. Atualize a tela e tente de novo.',
  '23505': 'Esse registro já existe.',
  '42501': 'Você não tem permissão para fazer isso.',
};

const POR_TEXTO = [
  ['Invalid login credentials', 'E-mail ou senha incorretos.'],
  ['User already registered', 'Este e-mail já está cadastrado.'],
  ['Email not confirmed', 'Confirme seu e-mail antes de entrar. Veja a caixa de entrada.'],
  ['CODIGO_INVALIDO', 'Código inválido. Confira com quem criou o grupo.'],
  ['JA_PARTICIPA', 'Você já participa deste grupo.'],
  ['NAO_PARTICIPA', 'Você não participa deste grupo.'],
  ['NAO_AUTENTICADO', 'Sua sessão expirou. Entre de novo.'],
  ['NOME_OBRIGATORIO', 'Informe o nome do grupo.'],
  ['CODIGO_INDISPONIVEL', 'Não foi possível gerar um código de convite. Tente de novo.'],
];

export function traduzirErro(erro) {
  if (!erro) return 'Algo deu errado. Tente de novo.';
  if (erro.code && POR_CODIGO[erro.code]) return POR_CODIGO[erro.code];

  const texto = erro.message || '';
  const achado = POR_TEXTO.find(([trecho]) => texto.includes(trecho));
  if (achado) return achado[1];
  if (/network|fetch|timeout|offline/i.test(texto)) return 'Sem conexão com a internet. Tente de novo.';
  return 'Algo deu errado. Tente de novo.';
}

// Executa uma ação de serviço e garante que ela nunca "estoura":
// qualquer exceção vira { ok: false, mensagem }.
export async function tentar(acao) {
  try {
    return await acao();
  } catch (erro) {
    return { ok: false, mensagem: traduzirErro(erro) };
  }
}
