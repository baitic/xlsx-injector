'use strict';

const XlsxTemplate = require('./index.js');
const fs = require('fs-extra');

async function run() {
  const data = fs.readJsonSync('./test/array.json');
  const template = new XlsxTemplate();

  await template.loadFile('./test/template.xlsx');

  for (const sheet of template.sheets) {
    await template.substitute(sheet.id, {
      rows: data
    });
  }

  await template.writeFile('./test/output.xlsx');
  console.log('OK: ./test/output.xlsx generado correctamente');
}

run().catch(function(err) {
  console.error('Error ejecutando test:', err);
  process.exit(1);
});