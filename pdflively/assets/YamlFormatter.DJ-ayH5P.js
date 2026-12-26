import{nt as e}from"./workflows.B1IsSOgy.js";import{t}from"./place.D6FcPo0l.js";import{r}from"./TextTool.uJenIfoQ.js";import{t as n}from"./preload-helper.BmMSU_Un.js";var i=r({id:`tools/yaml-formatter`,inputLabel:`YAML`,outputLabel:`Result`,placeholder:`Paste YAML here`,sample:`# Sample settings
server:   {host: localhost,  port: 8080}
users:
    - name: Anna
      phone: "03001234567"
    -   name:   Ali
`,save:()=>({name:`data.yaml`,type:`application/yaml`}),compute:async(r,i)=>{let{parseAllDocuments:a}=await n(async()=>{let{parseAllDocuments:e}=await import(`./browser.Do976Djr.js`);return{parseAllDocuments:e}},[]),o=a(r);if(!Array.isArray(o))throw new e(`There is no YAML here.`);for(let r of o){let n=r.errors[0];if(n){let r=n.linePos?.[0],i=n.code===`TAB_AS_INDENT`?`YAML must be indented with spaces, not tabs.`:n.message.split(/ at line \d+/)[0];throw r?new t(i,r.line,r.col,n.pos[0]):new e(i)}}return{text:o.map(e=>e.toString({indent:Number(i.indent),lineWidth:0,collectionStyle:i.flow?`block`:`any`})).join(``),notes:[o.length>1?{text:`Valid YAML with {n} documents.`,vars:{n:o.length}}:{text:`Valid YAML. Comments are kept.`}]}}});export{i as default};