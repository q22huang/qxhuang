const fs=require('fs'),path=require('path');
const root=__dirname,Engine=require('./assets/engine.js'),Schema=require('./assets/schema.js');
const d=Schema.prepare(JSON.parse(fs.readFileSync(path.join(root,'data/content.json'),'utf8')));
const errors=Schema.validate(d);if(errors.length)throw Error(errors.join('\n'));
fs.writeFileSync(path.join(root,'data/content.json'),JSON.stringify(d,null,2)+'\n');
for(const [name,html] of Object.entries(Engine.generate(d))){fs.mkdirSync(path.dirname(path.join(root,name)),{recursive:true});fs.writeFileSync(path.join(root,name),html);}
fs.writeFileSync(path.join(root,'data/content.js'),'window.SiteContent = '+Engine.scriptJSON(d)+';\n');
fs.writeFileSync(path.join(root,'.nojekyll'),'');
if(d.photo)fs.writeFileSync(path.join(root,Engine.photoPath(d)),Buffer.from(d.photo.base64,'base64'));
for(const {path:name,photo} of Engine.fieldPhotos(d)){const target=path.join(root,name);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,Buffer.from(photo.base64,'base64'));}
const fixed=['assets/features.js','assets/resources.css','assets/resources.js','assets/maps.js','assets/route-editor.js','assets/vendor/leaflet/leaflet.js','assets/vendor/leaflet/leaflet.css','assets/vendor/leaflet/LICENSE','assets/vendor/leaflet/images/layers.png','assets/vendor/leaflet/images/layers-2x.png','assets/vendor/leaflet/images/marker-icon.png','assets/vendor/leaflet/images/marker-icon-2x.png','assets/vendor/leaflet/images/marker-shadow.png','FIELDWORK-GUIDE.md','assets/style.css','assets/site.js','assets/favicon.svg','assets/portrait.jpg','assets/engine.js','assets/schema.js','assets/package.js','assets/editor.js','assets/editor.css','editor.html','README.md','CONTENT-NOTES.md','build.cjs','.nojekyll'];
fixed.push('preview.cjs','assets/draft-store.js');
const bundle={};for(const name of fixed){const target=path.join(root,name);if(!fs.existsSync(target))throw Error('Missing required file: '+name);bundle[name]=fs.readFileSync(target).toString('base64');}
fs.writeFileSync(path.join(root,'assets/bundle.js'),'window.SiteBundle = '+Engine.scriptJSON(bundle)+';\n');
console.log('Built '+(Engine.pages.length*2)+' pages and offline editing assets.');
