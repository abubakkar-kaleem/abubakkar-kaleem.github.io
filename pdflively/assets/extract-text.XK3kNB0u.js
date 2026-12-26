import{Y as e,Z as o}from"./workflows.B1IsSOgy.js";import{i}from"./pdf.0A2iNVtN.js";import{d}from"./lib.CRc9mvjs.js";import{i as n,r,t}from"./text.BlGMWdL6.js";var s=async([s],c,l)=>{let{file:u}=s,a=await d(u);try{let{pages:d,empty:s}=await n(a,i(String(c.pages??``),a.numPages),l),f=d.map(e=>{let o=c.layout===`paragraphs`?r(e.lines).map(e=>e.bullet?`• ${e.text.trim()}`:e.text.trim()).join(`

`):e.lines.map(e=>e.text).join(`
`);return c.marks?`--- Page ${e.page} ---
${o}`:o}).join(`

`).trim()+`
`,p=f.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’-]*/gu)?.length??0;return[{file:e(f,o(u.name,`txt`),`text/plain`),details:[`Pages: ${d.length}`,`Words: ${p}`],warning:t(s)}]}finally{a.loadingTask.destroy()}};export{s as run};