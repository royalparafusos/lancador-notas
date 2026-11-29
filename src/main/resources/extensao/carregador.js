// Carregador fixo do conector: o Chrome coloca este arquivo em toda página do DED+.
// Ele pede à extensão a lógica ATUAL (conteudo.js lido da pasta na hora), assim as melhorias
// chegam sem precisar recarregar a extensão.
try { chrome.runtime.sendMessage({ tipo: 'carregar' }); } catch (e) { /* extensão recarregando */ }
