import {uiCopy} from './calculator-ui.js';
const labels={
 da:{home:'Beregner',reading:'Læs også',skip:'Gå til indhold',language:'Sprog',payslip:'Fra brutto til netto',am:'AM-bidrag',glossary:'Ordliste',prelim:'Forskudsopgørelse 2027'},
 en:{home:'Calculator',reading:'Related guides',skip:'Skip to content',language:'Language',payslip:'From gross to take-home',am:'AM contribution',glossary:'Glossary',prelim:'2027 preliminary assessment'},
};
const related={guide:['examples','payslip','glossary','forskudsopgoerelse'],examples:['guide','payslip','method'],payslip:['examples','am-bidrag','method'], 'am-bidrag':['payslip','method','glossary'], glossary:['guide','am-bidrag','payslip'], forskudsopgoerelse:['guide','glossary','method'], method:['guide','examples','payslip']};
function linkLabels(l){const w=labels[l];return Object.fromEntries([...uiCopy(l).links.map(([key,title])=>[key,title]),['payslip',w.payslip],['am-bidrag',w.am],['glossary',w.glossary],['forskudsopgoerelse',w.prelim]]);}
export function readingNav(l,path){const w=labels[l];return `<nav class="ui-nav" aria-label="${l==='da'?'Beregner og vejledning':'Calculator and guides'}"><a href="/${l}/">${w.home}</a>${uiCopy(l).links.map(([key,title])=>`<a href="/${l}/${key}/"${path===`${key}/`?' aria-current="page"':''}>${title}</a>`).join('')}</nav>`;}
export function readingLanguages(l,path){const w=labels[l];return `<nav class="ui-language" aria-label="${w.language}">${['da','en'].map(k=>`<a href="/${k}/${path}" lang="${k}" hreflang="${k}"${l===k?' aria-current="page"':''} aria-label="${k==='da'?'Dansk':'English'}">${k.toUpperCase()}</a>`).join('')}</nav>`;}
export function readingBody(l,path,body){const w=labels[l], copies=linkLabels(l), topic=path.slice(0,-1), links=related[topic];
 return `<a class="skip-link" href="#article-content">${w.skip}</a><div class="reading-layout${links?'':' reading-single'}${topic==='forskudsopgoerelse'?' reading-forskudsopgoerelse':''}"><div class="reading-card" id="article-content" tabindex="-1">${body}</div>${links?`<aside class="reading-related" aria-labelledby="related-heading"><h2 id="related-heading">${w.reading}</h2><ul>${links.map(k=>`<li><a href="/${l}/${k}/">${copies[k]}<span aria-hidden="true">›</span></a></li>`).join('')}</ul></aside>`:''}</div>`;
}
