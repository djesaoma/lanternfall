// Lanternfall hand-in: copies static game and externally captured screenshots, then writes the
// deterministic make.fun dossier. Outside the grader MAKEFUN_OUTPUT_DIR stands in for /output.
import { cpSync, existsSync, mkdirSync, writeFileSync, lstatSync, readdirSync, openSync, readSync, closeSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';
const here=fileURLToPath(new URL('.',import.meta.url));
const out=process.env.MAKEFUN_OUTPUT_DIR??'/output';mkdirSync(out,{recursive:true});
cpSync(join(here,'game'),join(out,'game'),{recursive:true});mkdirSync(join(out,'screenshots'),{recursive:true});
if(existsSync(join(here,'screenshots')))cpSync(join(here,'screenshots'),join(out,'screenshots'),{recursive:true});
const caps:DossierCaps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
try{writeFileSync(join(out,'dossier.json'),buildDossier(out,caps));}
catch(err){if(!(err instanceof DossierError))throw err;console.error(refusalReport(out,'game',caps,err));process.exitCode=1;}
// The starter's refusal report walks the same caps before printing buildDossier's first refusal.
function dossierRefusals(dir:string,root:'game'|'app',caps:DossierCaps):string[]{
 const found:string[]=[];const rootDir=join(dir,root);const maxFiles=(caps as any)[`${root}_max_files`]??993;const maxBytes=(caps as any)[`${root}_max_bytes`]??50331648;const maxPath=(caps as any)[`${root}_path_max_bytes`]??1000;
 const walk=(base:string,rel='')=>{let entries;try{entries=readdirSync(base,{withFileTypes:true});}catch{found.push(`dossier: ${root}/${rel} cannot be read`);return;}for(const e of entries){const p=rel?`${rel}/${e.name}`:e.name;const full=join(base,e.name);if(Buffer.byteLength(p)>maxPath)found.push(`dossier cap: ${root}/${p} path exceeds ${maxPath} bytes`);if(e.isDirectory())walk(full,p);else if(!e.isFile())found.push(`dossier: ${root}/${p} is not a plain file`);}};
 if(!existsSync(rootDir))found.push(`dossier: ${root}/ is missing`);else walk(rootDir);
 let bytes=0,count=0;const sum=(base:string)=>{for(const e of readdirSync(base,{withFileTypes:true})){const p=join(base,e.name);if(e.isDirectory())sum(p);else if(e.isFile()){count++;bytes+=lstatSync(p).size;}}};if(existsSync(rootDir))sum(rootDir);if(count>maxFiles)found.push(`dossier cap: ${root}/ has ${count} files and directories (max ${maxFiles})`);if(bytes>maxBytes)found.push(`dossier cap: ${root}/ files total ${bytes} bytes (max ${maxBytes})`);
 const shots=join(dir,'screenshots');if(!existsSync(shots))found.push('dossier: screenshots/ is missing');else {const visible=readdirSync(shots,{withFileTypes:true}).filter(e=>e.isFile()&&!e.name.startsWith('.'));if(visible.length===0)found.push('dossier: screenshots/ holds no image (the first is the cover)');for(const e of visible){const p=join(shots,e.name),head=Buffer.alloc(8),fd=openSync(p,'r');readSync(fd,head,0,8,0);closeSync(fd);if(e.name.length>128||!/^[A-Za-z0-9_][A-Za-z0-9._-]*$/.test(e.name))found.push(`dossier: screenshots/${e.name} has an invalid name`);if(lstatSync(p).size>262144)found.push(`dossier cap: screenshots/${e.name} exceeds 262144 bytes`);if(!(head[0]===0x89&&head[1]===0x50&&head[2]===0x4e&&head[3]===0x47)&&!(head[0]===0xff&&head[1]===0xd8&&head[2]===0xff))found.push(`dossier: screenshots/${e.name} is not PNG or JPEG`);}}
 return found;
}
function refusalReport(dir:string,root:'game'|'app',caps:DossierCaps,err:Error):string {const reasons=dossierRefusals(dir,root,caps);return [`main.ts: no dossier.json written: buildDossier refuses this entry (${reasons.length} reasons):`,...reasons.map(r=>`  ${r}`),`(buildDossier stopped at the first it met: ${err.message})`].join('\n');}
export const HANDIN_LAYOUT=Object.freeze(['game/','screenshots/','dossier.json']);
