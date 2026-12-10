/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./client/ColorPlugin.js"
/*!*******************************!*\
  !*** ./client/ColorPlugin.js ***!
  \*******************************/
(module) {

"use strict";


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


/***/ },

/***/ "./node_modules/camunda-modeler-plugin-helpers/index.js"
/*!**************************************************************!*\
  !*** ./node_modules/camunda-modeler-plugin-helpers/index.js ***!
  \**************************************************************/
(module) {

/**
 * Validate and register a client plugin.
 *
 * @param {Object} plugin
 * @param {String} type
 */
function registerClientPlugin(plugin, type) {
  var plugins = window.plugins || [];
  window.plugins = plugins;

  if (!plugin) {
    throw new Error('plugin not specified');
  }

  if (!type) {
    throw new Error('type not specified');
  }

  plugins.push({
    plugin: plugin,
    type: type
  });
}

/**
 * Validate and register a bpmn-js plugin.
 *
 * Example use:
 *
 *    var registerBpmnJSPlugin = require('./camundaModelerPluginHelpers').registerBpmnJSPlugin;
 *    var module = require('./index');
 *
 *    registerBpmnJSPlugin(module);
 *
 * @param {Object} plugin
 */
function registerBpmnJSPlugin(plugin) {
  registerClientPlugin(plugin, 'bpmn.modeler.additionalModules');
}

module.exports.registerBpmnJSPlugin = registerBpmnJSPlugin;


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
/*!**************************!*\
  !*** ./client/client.js ***!
  \**************************/


var registerBpmnJSPlugin = (__webpack_require__(/*! camunda-modeler-plugin-helpers */ "./node_modules/camunda-modeler-plugin-helpers/index.js").registerBpmnJSPlugin);

var Cores16Module = __webpack_require__(/*! ./ColorPlugin */ "./client/ColorPlugin.js");

registerBpmnJSPlugin(Cores16Module);

})();

/******/ })()
;