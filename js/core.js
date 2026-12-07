/* Rechenkern – bewusst ohne Browser-Abhängigkeiten für Selbsttests. */
(function(root){
'use strict';
function parseNumber(value){
 if(typeof value==='number') return Number.isFinite(value)?value:NaN;
 if(typeof value!=='string') return NaN;
 const v=value.trim().replace(/\s/g,'').replace(/−/g,'-').replace(/,/g,'.');
 if(!v || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\/(?:[+-]?(?:\d+(?:\.\d*)?|\.\d+)))?$/.test(v))return NaN;
 if(v.includes('/')){let [a,b]=v.split('/').map(Number);return b===0?NaN:a/b;}
 return Number(v);
}
function approx(a,b,tolerance=0.005){return Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tolerance;}
function answerCorrect(task,answer){
 if(!task||answer==null)return false;
 if(task.kind==='pair')return Array.isArray(answer)&&answer.length===2&&approx(parseNumber(answer[0]),task.answer[0])&&approx(parseNumber(answer[1]),task.answer[1]);
 if(task.kind==='single')return approx(parseNumber(answer),task.answer);
 if(task.kind==='choice')return Number.isInteger(answer)&&answer===task.answer;
 return false;
}
function solve2x2(a,b,c,d,e,f){
 const values=[a,b,c,d,e,f];if(!values.every(Number.isFinite))return {type:'invalid'};
 const det=a*e-b*d;const ac=a*f-c*d;const bc=b*f-c*e;
 const scale=Math.max(1,...values.map(x=>Math.abs(x)));const tol=1e-10*scale*scale;
 if(Math.abs(det)>tol){const x=(c*e-b*f)/det,y=(a*f-c*d)/det;return {type:'unique',x,y,det,px:c*e-b*f,py:a*f-c*d};}
 if(Math.abs(ac)>tol || Math.abs(bc)>tol)return {type:'none',det};
 return {type:'infinite',det};
}
function validateContent(chapters,tasks){
 const ids=new Set(),problems=[];for(const c of chapters){if(ids.has(c.id))problems.push('Kapitel-ID doppelt: '+c.id);ids.add(c.id)}
 const taskIDs=new Set();for(const t of tasks){if(taskIDs.has(t.id))problems.push('Aufgaben-ID doppelt: '+t.id);taskIDs.add(t.id);
 if(!ids.has(t.chapter))problems.push('Unbekanntes Kapitel: '+t.id);
 if(!Number.isInteger(t.difficulty)||t.difficulty<1||t.difficulty>5)problems.push('Schwierigkeitsgrad falsch: '+t.id);
 if(!Array.isArray(t.solution)||t.solution.length===0)problems.push('Lösung fehlt: '+t.id);
 if(t.kind==='pair'&&(!Array.isArray(t.answer)||t.answer.length!==2))problems.push('Paar fehlt: '+t.id);
 if(t.kind==='choice'&&(!Array.isArray(t.options)||t.answer<0||t.answer>=t.options.length))problems.push('Auswahl ungültig: '+t.id);
 }
 return problems;
}
const api={parseNumber,approx,answerCorrect,solve2x2,validateContent};
root.LGSCore=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

