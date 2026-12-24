/**
 * Ponto de entrada do App da Web.
 * Injeta as configurações do config.gs no template HTML.
 * Use /exec?sync=1 para abrir o modo de marcação dos tempos da letra.
 */
function doGet(e) {
  const cfg = Object.assign({}, CONFIG_MANSAO, {
    modoSync: Boolean(e && e.parameter && e.parameter.sync === '1')
  });

  const template = HtmlService.createTemplateFromFile('projetoMansao');
  template.config = cfg;
  template.configJson = JSON.stringify(cfg).replace(/</g, '\\u003c');

  return template.evaluate()
    .setTitle(cfg.tituloPagina)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Inclui arquivos HTML parciais (como styles.html e js.html).
 */
function include(nomeArquivo) {
  return HtmlService.createHtmlOutputFromFile(nomeArquivo).getContent();
}

/**
 * Lê o arquivo MP3 no Google Drive e retorna em Base64
 * para reprodução nativa sem bloqueios de CORS/login no celular.
 */
function obterAudioMansao() {
  const arquivo = DriveApp.getFileById(CONFIG_MANSAO.drive.audioId);
  const blob = arquivo.getBlob();
  return {
    mimeType: blob.getContentType() || 'audio/mpeg',
    base64: Utilities.base64Encode(blob.getBytes())
  };
}
