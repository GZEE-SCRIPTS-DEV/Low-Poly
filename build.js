const fs = require('fs');
const path = require('path');
const ROOT = __dirname;
const MODULES = [
  'world/core.js', 'world/terrain.js', 'world/roads.js', 'world/buildings.js', 'world/cityglb.js',
  'world/airport.js', 'world/scenery.js', 'world/expansion.js', 'world/models3d.js', 'world/military.js',
  'world/environment.js', 'world/weather.js',
  'main.js', 'vehicles.js', 'systems.js', 'world/coast-traffic.js', 'world/aviation.js', 'world/life.js',
  'ui/core.js', 'ui/map.js', 'ui/hud-editor.js', 'ui/lowgram.js', 'ui/lowzap.js', 'ui/internet.js',
  'story/northvale.js', 'story/cinematics.js', 'story/campaign.js',
  'story/characters.js', 'story/actors.js', 'ui/save.js',
];
function read(p){ return fs.readFileSync(path.join(ROOT,p),'utf8'); }
const tpl = read('template.html');
const css = read('style.css');
const errors = read('errors.js');
const gltf = read('vendor/GLTFLoader.js');
const threeBuf = fs.readFileSync(path.join(ROOT,'vendor/three.full.js'));
const b64 = threeBuf.toString('base64');
let markers = [];
let idx = 0;
while(true){ const i = tpl.indexOf('<script>/*__MODULE__*/</script>', idx); if(i<0) break; markers.push(i); idx = i+1; }
if(markers.length===0){ console.error('template sem marcadores'); process.exit(1); }
if(markers.length !== MODULES.length){ console.error('template tem '+markers.length+' marcadores, mas MODULES tem '+MODULES.length); process.exit(1); }
let out = '';
let last = 0;
for(let i=0;i<markers.length;i++){
  const pos = markers[i];
  out += tpl.slice(last,pos);
  out += '<script>\n' + read(MODULES[i]) + '\n</script>';
  last = pos + '<script>/*__MODULE__*/</script>'.length;
}
out += tpl.slice(last);
out = out.replace('<style>/*__STYLE__*/</style>', '<style>\n' + css + '\n</style>');
out = out.replace('<script>/*__ERRORS__*/</script>', '<script>' + errors + '</script>');
out = out.replace('<script>/*__GLTF__*/</script>', '<script>\n' + gltf + '\n</script>');
out = out.replace('<script>/*__THREE__*/</script>', '<script src="data:application/javascript;base64,' + b64 + '"></script>');
fs.writeFileSync(path.join(ROOT,'index.html'), out, 'utf8');
console.log('index.html gerado:', out.length, 'bytes,', MODULES.length, 'modulos');