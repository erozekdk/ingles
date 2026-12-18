// Vuelca un archivo de idioma (i18n/<id>.js o contenido/<id>.js) a JSON por stdout.
const fs=require('fs'),vm=require('vm');
const f=process.argv[2];
const ctx={window:{I18N:{}},CONT:{}};ctx.window.CONT=ctx.CONT;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const id=process.argv[3];
const out=/contenido/.test(f)?ctx.CONT[id]:ctx.window.I18N[id];
process.stdout.write(JSON.stringify(out));
