'use strict';

// Paleta de 16 cores pra dentro do proprio popup nativo do "pincel" (Set color)
// do Camunda Modeler. Esse popup e do pacote bpmn-io/bpmn-js-color-picker, que
// le a lista de cores via injecao de config (config.colorPicker.colors) - se
// nao for informado, ele usa uma lista fixa de 6 (Default, Blue, Orange, Green,
// Red, Purple). Aqui a gente so sobrescreve esse valor de config com 16 cores,
// sem precisar de nenhuma UI/painel novo: o popup, os icones, o clique - tudo
// continua sendo o mesmo que ja existe, so com mais opcoes de cor na lista.
var CORES_16 = [
  { label: 'Default', fill: undefined, stroke: undefined },
  { label: 'Azul', fill: '#BBDEFB', stroke: '#0D4372' },
  { label: 'Laranja', fill: '#FFE0B2', stroke: '#6B3C00' },
  { label: 'Verde', fill: '#C8E6C9', stroke: '#205022' },
  { label: 'Vermelho', fill: '#FFCDD2', stroke: '#831311' },
  { label: 'Roxo', fill: '#E1BEE7', stroke: '#5B176D' },
  { label: 'Amarelo', fill: '#FFF9C4', stroke: '#7A6A00' },
  { label: 'Ciano', fill: '#B2EBF2', stroke: '#00575B' },
  { label: 'Rosa', fill: '#F8BBD0', stroke: '#83134C' },
  { label: 'Marrom', fill: '#D7CCC8', stroke: '#4A2C20' },
  { label: 'Cinza', fill: '#E0E0E0', stroke: '#3B3B3B' },
  { label: 'Verde-limao', fill: '#F0F4C3', stroke: '#4C5300' },
  { label: 'Indigo', fill: '#C5CAE9', stroke: '#1A237E' },
  { label: 'Turquesa', fill: '#B2DFDB', stroke: '#004D40' },
  { label: 'Bordo', fill: '#F5C6C6', stroke: '#5C1010' },
  { label: 'Azul-marinho', fill: '#CFD8DC', stroke: '#102027' }
];

module.exports = {
  'config.colorPicker': ['value', { colors: CORES_16 }]
};
