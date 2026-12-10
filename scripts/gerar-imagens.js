'use strict';

// Gera as imagens do README a partir da paleta que o plugin usa de verdade
// (client/ColorPlugin.js). Mudou alguma cor? Rode `npm run imagens`.

var fs = require('fs');
var path = require('path');

var CORES = require('../client/ColorPlugin.js')['config.colorPicker'][1].colors;
var SAIDA = path.join(__dirname, '..', 'assets');
var FONTE = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans',Helvetica,Arial,sans-serif";
var MONO = "ui-monospace,SFMono-Regular,Consolas,'Liberation Mono',monospace";

function preenchimento(cor) { return cor.fill || '#FFFFFF'; }
function contorno(cor) { return cor.stroke || '#22242C'; }

function banner() {
  var lado = 40, vao = 12, x0 = 620, y0 = 32;
  var quadrados = CORES.map(function (cor, i) {
    var x = x0 + (i % 4) * (lado + vao);
    var y = y0 + Math.floor(i / 4) * (lado + vao);
    var atraso = (i * 0.08).toFixed(2);
    return '<g><rect x="' + x + '" y="' + y + '" width="' + lado + '" height="' + lado + '" rx="8" fill="' + preenchimento(cor) +
      '" stroke="' + contorno(cor) + '" stroke-width="3"/>' +
      '<animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0;0 0" keyTimes="0;0.1;0.2;1" dur="3.2s" begin="' + atraso + 's" repeatCount="indefinite"/></g>';
  }).join('\n');

  var faixa = CORES.slice(1).map(function (cor, i) {
    var largura = 900 / (CORES.length - 1);
    return '<rect x="' + (i * largura).toFixed(2) + '" y="252" width="' + (largura + 0.5).toFixed(2) + '" height="8" fill="' + cor.stroke + '"/>';
  }).join('');

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 260" width="900" height="260" role="img" aria-label="Paleta 16 cores: mais opções no pincel do Camunda Modeler">',
    '<defs>',
    '<linearGradient id="fundo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#171a26"/><stop offset="1" stop-color="#0d0f16"/></linearGradient>',
    '<clipPath id="moldura"><rect width="900" height="260" rx="20"/></clipPath>',
    '</defs>',
    '<g clip-path="url(#moldura)">',
    '<rect width="900" height="260" fill="url(#fundo)"/>',
    faixa,
    '</g>',
    '<g font-family="' + FONTE + '">',
    '<text x="56" y="108" font-size="46" font-weight="700" fill="#f5f6fa">Paleta 16 cores</text>',
    '<text x="58" y="146" font-size="19" fill="#9aa0b4">mais opções no pincel do Camunda Modeler</text>',
    '<rect x="56" y="174" width="232" height="32" rx="16" fill="#1f2333" stroke="#2f3550"/>',
    '<text x="172" y="195" font-size="14" fill="#d6d9e6" text-anchor="middle">de 6 para 16 · mesmo popup</text>',
    '</g>',
    quadrados,
    '</svg>',
    ''
  ].join('\n');
}

function tabela(tema) {
  var t = tema === 'escuro'
    ? { fundo: '#0d1117', borda: '#30363d', texto: '#e6edf3', apoio: '#9198a1' }
    : { fundo: '#ffffff', borda: '#d0d7de', texto: '#1f2328', apoio: '#59636e' };
  var colunas = 4, largura = 210, altura = 74, margem = 30;
  var linhas = Math.ceil(CORES.length / colunas);
  var W = margem * 2 + colunas * largura, H = margem * 2 + linhas * altura - 14;

  var celulas = CORES.map(function (cor, i) {
    var x = margem + (i % colunas) * largura;
    var y = margem + Math.floor(i / colunas) * altura;
    var codigo = cor.fill ? cor.fill + ' · ' + cor.stroke : 'sem cor';
    var tracejado = cor.fill ? '' : ' stroke-dasharray="4 3"';
    return '<rect x="' + x + '" y="' + y + '" width="54" height="40" rx="7" fill="' + preenchimento(cor) + '" stroke="' + (cor.stroke || t.apoio) + '" stroke-width="2.5"' + tracejado + '/>' +
      '<text x="' + (x + 66) + '" y="' + (y + 17) + '" font-size="15" font-weight="600" fill="' + t.texto + '">' + cor.label + '</text>' +
      '<text x="' + (x + 66) + '" y="' + (y + 36) + '" font-size="11.5" font-family="' + MONO + '" fill="' + t.apoio + '">' + codigo + '</text>';
  }).join('\n');

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="As 16 cores da paleta, com o código de preenchimento e de contorno de cada uma">',
    '<rect x="1" y="1" width="' + (W - 2) + '" height="' + (H - 2) + '" rx="14" fill="' + t.fundo + '" stroke="' + t.borda + '"/>',
    '<g font-family="' + FONTE + '">',
    celulas,
    '</g>',
    '</svg>',
    ''
  ].join('\n');
}

fs.mkdirSync(SAIDA, { recursive: true });
fs.writeFileSync(path.join(SAIDA, 'banner.svg'), banner());
fs.writeFileSync(path.join(SAIDA, 'cores-claro.svg'), tabela('claro'));
fs.writeFileSync(path.join(SAIDA, 'cores-escuro.svg'), tabela('escuro'));
console.log('ok: banner.svg, cores-claro.svg e cores-escuro.svg em assets/ (' + CORES.length + ' cores)');
