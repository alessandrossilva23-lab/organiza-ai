// VALIDAÇÕES dos formulários. Cada função devolve '' (tudo certo) ou a mensagem de erro.

export function validarObrigatorio(valor, nomeCampo) {
  return (valor || '').trim() ? '' : `Preencha ${nomeCampo}.`;
}

export function validarEmail(email) {
  const valor = (email || '').trim();
  if (!valor) return 'Informe o e-mail.';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor) ? '' : 'E-mail inválido. Exemplo: nome@dominio.com';
}

export function validarSenha(senha) {
  if (!senha) return 'Informe a senha.';
  return senha.length >= 6 ? '' : 'A senha precisa ter pelo menos 6 caracteres.';
}

export function validarTamanhoMaximo(valor, maximo, nomeCampo) {
  return (valor || '').length > maximo ? `${nomeCampo} aceita até ${maximo} caracteres.` : '';
}

// Data opcional no formato AAAA-MM-DD (mesmo formato guardado no banco).
export function validarDataOpcional(texto) {
  const valor = (texto || '').trim();
  if (!valor) return '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return 'Use o formato AAAA-MM-DD. Exemplo: 2026-12-31';
  const [ano, mes, dia] = valor.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);
  const existe = data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
  return existe ? '' : 'Essa data não existe.';
}

export function temErro(erros) {
  return Object.values(erros).some(Boolean);
}
