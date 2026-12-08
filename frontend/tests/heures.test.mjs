// Hours and dates typed as text (issue 52: native pickers close the Home Assistant app for Mac).
import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {build} from 'esbuild';

const temp=mkdtempSync(join(tmpdir(),'hestia-heures-'));
after(()=>rmSync(temp,{recursive:true,force:true}));
await build({entryPoints:[fileURLToPath(new URL('../heures.ts',import.meta.url))],bundle:true,platform:'node',format:'esm',outdir:temp,outExtension:{'.js':'.mjs'},logLevel:'silent'});
const {normHm,normDay,frDay}=await import(pathToFileURL(join(temp,'heures.mjs')).href);

test('an hour is read however it is typed',()=>{
  for(const [typed,hm] of [['22:00','22:00'],['22','22:00'],['22h','22:00'],['22h30','22:30'],['22 h 30','22:30'],['2230','22:30'],['7:5','07:05'],['0','00:00'],['6.15','06:15'],['','']])
    assert.equal(normHm(typed),hm,typed);
});
test('an impossible hour is refused',()=>{
  for(const typed of ['24:00','12:60','abc','1:2:3','99'])assert.equal(normHm(typed),null,typed);
});
test('a date is read in French or ISO, and shown in French',()=>{
  assert.equal(normDay('31/12/2026'),'2026-12-31');
  assert.equal(normDay('1/2/2026'),'2026-02-01');
  assert.equal(normDay('2026-12-31'),'2026-12-31');
  assert.equal(normDay(''),'');
  assert.equal(normDay('31/02/2026'),null);
  assert.equal(normDay('demain'),null);
  assert.equal(frDay('2026-12-31'),'31/12/2026');
});
