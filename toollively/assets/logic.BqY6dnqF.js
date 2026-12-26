import{r as e}from"./format.CnpJ_XMJ.js";import{a as t,n}from"./storage.BcsuxRu1.js";var r=`AED|UAE Dirham
AFN|Afghan Afghani
ALL|Albanian Lek
AMD|Armenian Dram
AOA|Angolan Kwanza
ARS|Argentine Peso
AUD|Australian Dollar
AWG|Aruban Florin
AZN|Azerbaijani Manat
BAM|Bosnian Mark
BBD|Barbadian Dollar
BDT|Bangladeshi Taka
BHD|Bahraini Dinar
BIF|Burundian Franc
BMD|Bermudan Dollar
BND|Brunei Dollar
BOB|Bolivian Boliviano
BRL|Brazilian Real
BSD|Bahamian Dollar
BTN|Bhutanese Ngultrum
BWP|Botswanan Pula
BYN|Belarusian Ruble
BZD|Belize Dollar
CAD|Canadian Dollar
CDF|Congolese Franc
CHF|Swiss Franc
CLP|Chilean Peso
CNY|Chinese Yuan
COP|Colombian Peso
CRC|Costa Rican Colón
CUP|Cuban Peso
CVE|Cape Verdean Escudo
CZK|Czech Koruna
DJF|Djiboutian Franc
DKK|Danish Krone
DOP|Dominican Peso
DZD|Algerian Dinar
EGP|Egyptian Pound
ERN|Eritrean Nakfa
ETB|Ethiopian Birr
EUR|Euro
FJD|Fijian Dollar
FKP|Falkland Islands Pound
GBP|British Pound
GEL|Georgian Lari
GHS|Ghanaian Cedi
GIP|Gibraltar Pound
GMD|Gambian Dalasi
GNF|Guinean Franc
GTQ|Guatemalan Quetzal
GYD|Guyanaese Dollar
HKD|Hong Kong Dollar
HNL|Honduran Lempira
HTG|Haitian Gourde
HUF|Hungarian Forint
IDR|Indonesian Rupiah
ILS|Israeli New Shekel
INR|Indian Rupee
IQD|Iraqi Dinar
IRR|Iranian Rial
ISK|Icelandic Króna
JMD|Jamaican Dollar
JOD|Jordanian Dinar
JPY|Japanese Yen
KES|Kenyan Shilling
KGS|Kyrgyz Som
KHR|Cambodian Riel
KMF|Comorian Franc
KPW|North Korean Won
KRW|South Korean Won
KWD|Kuwaiti Dinar
KYD|Cayman Islands Dollar
KZT|Kazakhstani Tenge
LAK|Laotian Kip
LBP|Lebanese Pound
LKR|Sri Lankan Rupee
LRD|Liberian Dollar
LSL|Lesotho Loti
LYD|Libyan Dinar
MAD|Moroccan Dirham
MDL|Moldovan Leu
MGA|Malagasy Ariary
MKD|Macedonian Denar
MMK|Myanmar Kyat
MNT|Mongolian Tugrik
MOP|Macanese Pataca
MRU|Mauritanian Ouguiya
MUR|Mauritian Rupee
MVR|Maldivian Rufiyaa
MWK|Malawian Kwacha
MXN|Mexican Peso
MYR|Malaysian Ringgit
MZN|Mozambican Metical
NAD|Namibian Dollar
NGN|Nigerian Naira
NIO|Nicaraguan Córdoba
NOK|Norwegian Krone
NPR|Nepalese Rupee
NZD|New Zealand Dollar
OMR|Omani Rial
PAB|Panamanian Balboa
PEN|Peruvian Sol
PGK|Papua New Guinean Kina
PHP|Philippine Peso
PKR|Pakistani Rupee
PLN|Polish Zloty
PYG|Paraguayan Guarani
QAR|Qatari Riyal
RON|Romanian Leu
RSD|Serbian Dinar
RUB|Russian Ruble
RWF|Rwandan Franc
SAR|Saudi Riyal
SBD|Solomon Islands Dollar
SCR|Seychellois Rupee
SDG|Sudanese Pound
SEK|Swedish Krona
SGD|Singapore Dollar
SHP|St. Helena Pound
SLE|Sierra Leonean Leone
SOS|Somali Shilling
SRD|Surinamese Dollar
SSP|South Sudanese Pound
STN|São Tomé & Príncipe Dobra
SYP|Syrian Pound
SZL|Swazi Lilangeni
THB|Thai Baht
TJS|Tajikistani Somoni
TMT|Turkmenistani Manat
TND|Tunisian Dinar
TOP|Tongan Paʻanga
TRY|Turkish Lira
TTD|Trinidad & Tobago Dollar
TWD|New Taiwan Dollar
TZS|Tanzanian Shilling
UAH|Ukrainian Hryvnia
UGX|Ugandan Shilling
USD|US Dollar
UYU|Uruguayan Peso
UZS|Uzbekistani Som
VES|Venezuelan Bolívar
VND|Vietnamese Dong
VUV|Vanuatu Vatu
WST|Samoan Tala
XAF|Central African CFA Franc
XCD|East Caribbean Dollar
XOF|West African CFA Franc
XPF|CFP Franc
YER|Yemeni Rial
ZAR|South African Rand
ZMW|Zambian Kwacha`.split(`
`).map(e=>{let[t,n]=e.split(`|`);return{code:t,name:n}}),i=new Map(r.map(e=>[e.code,e])),a=e=>i.has(e),o=e=>i.get(e)?.name??e,s=[`USD`,`EUR`,`GBP`,`JPY`,`CNY`,`AUD`,`CAD`,`CHF`,`HKD`,`SGD`,`INR`,`KRW`,`SEK`,`NOK`,`NZD`,`MXN`,`BRL`,`ZAR`,`AED`,`SAR`,`TRY`],c=new Set([`JPY`,`KRW`,`VND`,`IDR`,`CLP`,`PYG`,`UGX`,`XOF`,`XAF`,`XPF`,`RWF`,`BIF`,`GNF`,`KMF`,`DJF`,`VUV`,`ISK`]),l=new Set([`KWD`,`BHD`,`OMR`,`JOD`,`TND`,`LYD`,`IQD`]),u=e=>c.has(e)?0:l.has(e)?3:2,d=`rates:currency`,f=36e5,p=864e5,m=8e3,h=`https://api.frankfurter.dev/v2/rates`,g=`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@`,_=`https://latest.currency-api.pages.dev/v1/currencies/usd.min.json`,v=e=>typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e)&&!Number.isNaN(Date.parse(e)),y=e=>typeof e==`number`&&Number.isFinite(e)&&e>0,b=e=>new Date(e).toISOString().slice(0,10),x=(e,t)=>Math.floor((Date.parse(b(t))-Date.parse(e))/p);function S(e,t,n){let r={USD:[1,``]},i=``;for(let[e,o,s]of t)e===`USD`||!a(e)||!y(o)||!v(s)||x(s,n)<-2||(r[e]=[o,s],s>i&&(i=s));if(!i||x(i,n)>10)return null;let o=e=>r[e]?.[0]??0;return o(`EUR`)<.2||o(`EUR`)>5||o(`JPY`)<20||o(`JPY`)>2e4||Object.keys(r).length<30?null:(r.USD=[1,i],{source:e,date:i,fetchedAt:n,rates:r})}function C(e,t){return Array.isArray(e)?S(`frankfurter`,e.filter(e=>e&&typeof e==`object`&&e.base===`USD`&&typeof e.quote==`string`).map(e=>[e.quote,e.rate,e.date]),t):null}function w(e,t){let n=e;return!n||typeof n!=`object`||!n.usd||typeof n.usd!=`object`?null:S(`currency-api`,Object.entries(n.usd).map(([e,t])=>[e.toUpperCase(),t,n.date]),t)}async function T(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(),m);try{let r=await t(e,{signal:n.signal,credentials:`omit`,referrerPolicy:`no-referrer`,cache:`no-cache`});return r.ok?await r.json():null}catch{return null}finally{clearTimeout(r)}}async function E(e=(e,t)=>fetch(e,t),t=Date.now()){let n=e=>`${g}${e}/v1/currencies/usd.min.json`,r=[[`${h}?base=USD`,C],[n(b(t)),w],[n(`latest`),w],[_,w]];for(let[n,i]of r){let r=i(await T(n,e),t);if(r)return r}return null}var D=e=>t(d,e);function O(){let e=n(d,null);return!e||typeof e!=`object`||e.source!==`frankfurter`&&e.source!==`currency-api`||!v(e.date)||typeof e.fetchedAt!=`number`||!e.rates||typeof e.rates!=`object`?null:e}function k(e,t,n){let r=e?.rates[t],i=e?.rates[n];return!e||!Array.isArray(r)||!Array.isArray(i)||!y(r[0])||!y(i[0])||!v(r[1])||!v(i[1])?null:{rate:t===n?1:i[0]/r[0],date:r[1]<i[1]?r[1]:i[1],source:e.source}}var A=(e,t)=>k(O(),e,t);function j(t,n){if(!Number.isFinite(t))return`—`;if(t!==0&&Math.abs(t)<.1)return e(Number(t.toPrecision(3)),10);let r=u(n),i=Number(t.toFixed(r));return e(i,r,Number.isInteger(i)?0:r)}var M=t=>t>=1?e(t,t>=1e3?2:4):e(Number(t.toPrecision(5)),12),N=e=>e<1;function P(e,t,n){let r=n.fee??0;if(!(e>0)||!(t>0)||r<0||r>e)return null;let i=t;if(n.quote!=null){if(!(n.quote>0))return null;i=N(t)?1/n.quote:n.quote}else if(n.margin!=null){if(n.margin<0||n.margin>=100)return null;i=t*(1-n.margin/100)}let a=e*t,o=(e-r)*i;return{received:o,reference:a,lost:a-o,lostPercent:(a-o)/a*100,rate:i}}async function F(e,t,n,r=(e,t)=>fetch(e,t),i=Date.now()){let a=function(e,t,n){if(!Array.isArray(e))return[];let r=new Map;for(let i of e)i&&i.base===t&&i.quote===n&&v(i.date)&&y(i.rate)&&r.set(i.date,i.rate);return[...r].map(([e,t])=>({date:e,rate:t})).sort((e,t)=>e.date.localeCompare(t.date))}(await T(`${h}?base=${e}&quotes=${t}&from=${b(i-n*p)}`,r),e,t);return a.length>1?a:null}function I(e){let t=e[0],n=e[0];for(let r of e)r.rate<t.rate&&(t=r),r.rate>n.rate&&(n=r);let r=e[0],i=e[e.length-1];return{low:t,high:n,first:r,last:i,change:(i.rate-r.rate)/r.rate*100}}function L(e,t){if(t<=e){let n=Math.abs(e)*.01||1;e-=n,t+=n}let n=(t-e)/3,r=10**Math.floor(Math.log10(n)),i=[1,2,5,10].map(e=>e*r).find(e=>e>=n),a=[];for(let n=Math.floor(e/i+1e-9);n*i<t+i*(1-1e-9);n++)a.push(Number((n*i).toPrecision(12)));return a}var R=e=>[...new Set(e.split(`,`).map(e=>e.trim().toUpperCase()).filter(a))].slice(0,30);export{u as _,F as a,k as c,R as d,N as f,j as formatAmount,o as g,A as getCachedRate,r as h,P as i,I as l,s as m,x as n,E as o,D as p,O as r,M as s,f as t,L as u,a as v};