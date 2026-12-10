<div align="center">

<img src="assets/banner.svg" width="100%" alt="Paleta 16 cores: mais opções no pincel do Camunda Modeler">

<p>
  <img src="https://img.shields.io/badge/testado%20no-Camunda%20Modeler%205.45-FC5D0D?style=for-the-badge&logo=camunda&logoColor=white" alt="Testado no Camunda Modeler 5.45">
  <img src="https://img.shields.io/badge/plugin-bpmn--js-30363d?style=for-the-badge" alt="Plugin do bpmn-js">
  <img src="https://img.shields.io/badge/licen%C3%A7a-MIT-2ea44f?style=for-the-badge" alt="Licença MIT">
</p>

O pincel do Camunda Modeler vem com 6 opções de cor.<br>
Com este plugin ele passa a mostrar 16. O popup é o mesmo e o clique também.

</div>

## Antes e depois

<table>
  <tr>
    <th>Sem o plugin: 6 opções</th>
    <th>Com o plugin: 16 opções</th>
  </tr>
  <tr>
    <td><img src="assets/antes.png" alt="Popup do pincel do Camunda Modeler com 6 opções de cor"></td>
    <td><img src="assets/depois.png" alt="Popup do pincel do Camunda Modeler com 16 opções de cor"></td>
  </tr>
</table>

<sub>Prints do Camunda Modeler 5.45 no Windows.</sub>

## As cores

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/cores-escuro.svg">
  <img src="assets/cores-claro.svg" width="100%" alt="As 16 cores da paleta, com o código de preenchimento e de contorno de cada uma">
</picture>

As 6 primeiras são as que o Camunda Modeler já trazia, com os mesmos códigos. As outras 10 seguem a mesma ideia: fundo claro, para o texto da tarefa continuar legível, e contorno escuro do mesmo tom.

## Instalação

1. Baixe este repositório (**Code > Download ZIP**) ou clone:

   ```bash
   git clone https://github.com/SergioS0ares/camunda-modeler-plugin-16-colors.git
   ```

2. Copie a pasta `camunda-modeler-plugin-16-colors` inteira para a pasta de plugins do Camunda Modeler:

   | Sistema | Pasta |
   |---|---|
   | Windows | `%APPDATA%\camunda-modeler\resources\plugins\` |
   | macOS | `~/Library/Application Support/camunda-modeler/resources/plugins/` |
   | Linux | `~/.config/camunda-modeler/resources/plugins/` |
   | Versão portátil (zip) | `resources\plugins\` dentro da pasta do próprio Camunda Modeler |

   Se a pasta `plugins` não existir, crie.

3. Reinicie o Camunda Modeler e abra o pincel de qualquer elemento: devem aparecer as 16 opções.

Para usar não precisa de `npm install`: o `client/client-bundle.js` já vem pronto.

## Como usar

Selecione um elemento, clique no pincel do menu de contexto e escolha a cor. É o mesmo caminho de antes, só que com mais opções.

## Como funciona

O popup do pincel é do [`bpmn-js-color-picker`](https://github.com/bpmn-io/bpmn-js-color-picker), que já vem embutido no Camunda Modeler. Ele lê a lista de cores da configuração `colorPicker.colors` e, quando ninguém informa nada, usa as 6 de fábrica. O plugin só preenche essa configuração:

```js
module.exports = {
  'config.colorPicker': ['value', { colors: CORES_16 }]
};
```

Não tem painel novo nem atalho novo. A cor vai para o XML do mesmo jeito que o pincel já gravava.

## Trocar as cores

1. Edite a lista em [`client/ColorPlugin.js`](client/ColorPlugin.js). Cada item tem `label`, `fill` (fundo) e `stroke` (contorno).
2. Gere o bundle e as imagens do README:

   ```bash
   npm install
   npm run client     # gera client/client-bundle.js
   npm run imagens    # atualiza as imagens em assets/
   ```

3. Reinicie o Camunda Modeler.

## Estrutura

```
index.js                  registro do plugin (nome e script)
client/ColorPlugin.js     a paleta
client/client.js          entrada do webpack
client/client-bundle.js   o arquivo que o Camunda Modeler carrega
scripts/gerar-imagens.js  gera o banner e a tabela de cores a partir da paleta
```

<details>
<summary><b>English</b></summary>
<br>

**16-color palette for Camunda Modeler.** The built-in color picker (the paintbrush in the context pad) ships with 6 colors. This plugin sets `config.colorPicker.colors` to 16 options and keeps the same popup and the same click. Color labels are in Portuguese.

To install, copy this folder into `resources/plugins` under the Camunda Modeler data directory (`%APPDATA%\camunda-modeler` on Windows, `~/Library/Application Support/camunda-modeler` on macOS, `~/.config/camunda-modeler` on Linux), or next to the executable for the portable build, then restart the app.

</details>

## Licença

[MIT](LICENSE). Feito por [Sérgio Soares](https://github.com/SergioS0ares).
