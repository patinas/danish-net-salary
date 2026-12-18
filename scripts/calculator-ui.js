const wording = {
  da: { hero: 'Hvad får du udbetalt?', sub: 'Brug tallene fra dit skattekort.', inputs: 'Dine tal', sample: 'Prøv et eksempel', deduction: 'Månedsfradrag (kr.)', deductionHint: 'Fradrag bruges kun på hovedkortet.', advanced: 'Pension og ATP (valgfrit)', submit: 'Beregn nettoløn', estimate: 'Nettoløn (estimat)', net: 'Nettoløn', local: 'Vejledende. Beregnes i din browser.', payslip: 'Ikke en lønseddel', ad: 'Annonceplads (inaktiv)', breakdown: 'Se hele beregningen', links: [['examples','Regneeksempler','Se typiske løn- og skatteeksempler.'],['guide','Skattekort-guide','Find trækprocent og månedsfradrag.'],['method','Metode','Sådan beregnes AM-bidrag og A-skat.'],['privacy','Privatliv']] },
  en: { hero: 'What will you take home?', sub: 'Use the figures from your tax card.', inputs: 'Your figures', sample: 'Try an example', deduction: 'Monthly allowance (DKK)', deductionHint: 'The allowance only applies to the main tax card.', advanced: 'Pension and ATP (optional)', submit: 'Calculate take-home pay', estimate: 'Take-home pay (estimate)', net: 'Take-home pay', local: 'Estimate only. Calculated in your browser.', payslip: 'Not a payslip', ad: 'Ad space (inactive)', breakdown: 'See the full calculation', links: [['examples','Worked examples','See common pay and tax examples.'],['guide','Tax card guide','Find your tax rate and monthly allowance.'],['method','Method','How AM contribution and income tax are calculated.'],['privacy','Privacy']] },
};
export const uiBrand = (l,title) => `<a class="brand" href="/${l}/" aria-label="CalcFjord: ${title}"><svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><path fill="#fff" d="M8 8h48v12H22v10h27v12H22v14H8z"/><path fill="#ce745c" d="M32 50h24v6H32z"/></svg><span class="brand-name">CalcFjord</span></a>`;
export const uiCopy = l => wording[l];
export const uiNav = l => `<nav class="ui-nav" aria-label="${l==='da'?'Beregner og vejledning':'Calculator and guides'}">${wording[l].links.map(([href,title])=>`<a href="/${l}/${href}/">${title}</a>`).join('')}</nav>`;
export const uiLanguage = l => `<div class="ui-language" role="group" aria-label="${l==='da'?'Sprog':'Language'}">${['da','en'].map(k=>`<button type="button" lang="${k}" data-ui-language="${k}" aria-pressed="${k===l}" aria-label="${k==='da'?'Dansk':'English'}">${k.toUpperCase()}</button>`).join('')}</div>`;
export function calculatorUi(l,t,field,rows) {
  const u=wording[l];
  const card=`<div class="field"><label for="card">${t.card}</label><select id="card"><option value="main">${l==='en'?'Main card':t.main}</option><option value="secondary">${l==='en'?'Secondary card':t.secondary}</option></select></div>`;
  const split=[['net',u.net],['am','AM-bidrag'],['incomeTax',l==='da'?'A-skat':'A-tax'],['employeePension',l==='da'?'Pension':'Pension'],['atp','ATP']];
  return `<a class="skip-link" href="#calculator">${l==='da'?'Gå til beregner':'Skip to calculator'}</a>
  <section class="ui-hero"><h1>${u.hero}</h1><p>${u.sub} <span class="ui-tax-year">${t.tag}</span></p></section>
  <div class="ui-layout">
    <section class="ui-inputs" aria-labelledby="ui-input-heading">
      <form id="calculator" novalidate>
        <div class="ui-input-head"><h2 id="ui-input-heading">${u.inputs}</h2><button id="example" type="button">${u.sample}</button></div>
        ${field('gross',t.gross,'','min="0" max="1000000" step="0.01" required')}
        <div class="fields">${card}${field('yearOfBirth',t.birth,'','min="1900" max="2026" step="1"')}</div>
        <div class="fields">${field('rate',t.rate,'','min="0" max="100" step="0.01" required')}<div>${field('deduction',u.deduction,'','min="0" max="1000000" step="0.01" aria-describedby="ui-deduction-note" required')}<p class="ui-help" id="ui-deduction-note">${u.deductionHint}</p></div></div>
        <details class="ui-optional"><summary>${u.advanced}</summary><p>${t.advancedHelp}</p><div class="fields">${field('pension',t.pension,0,'min="0" max="100" step="0.01"')}${field('atp',t.atp,0,'min="0" step="0.01"')}</div></details>
        <div class="error" id="error" role="alert" tabindex="-1" hidden></div>
        <button type="submit" class="primary">${u.submit}</button>
      </form>
    </section>
    <aside class="ui-results">
      <section class="ui-result" aria-live="polite" aria-atomic="true">
        <div id="ready"><h2>${u.estimate}</h2><p class="date-result">${t.ready}</p></div>
        <div id="result" hidden>
          <div class="ui-result-meta"><span id="ui-result-context"></span><span id="ui-result-inputs"></span></div>
          <h2>${u.estimate}</h2><p class="ui-net"><span id="net"></span> <span class="currency">${l==='da'?'kr.':'DKK'}</span> <span class="ui-pay-period">${l==='da'?'pr. måned':'per month'}</span></p>
          <div class="ui-split-bar" id="ui-split-bar" aria-hidden="true">${split.map(([k])=>`<span data-split-segment="${k}" class="ui-tone-${k}"></span>`).join('')}</div>
          <ul class="ui-split-values" id="ui-split-values">${split.map(([k,label])=>`<li data-split-row="${k}"><span><i class="ui-tone-${k}" aria-hidden="true"></i>${label}</span><strong data-split-value="${k}"></strong></li>`).join('')}</ul>
        </div>
      </section>
      <p class="ui-privacy-note"><strong>${u.local}</strong><span>${u.payslip}</span></p>
      <details id="ui-breakdown" class="ui-breakdown" hidden><summary>${u.breakdown}</summary><div class="breakdown">${rows}</div><p class="ui-help">${t.note}</p></details>
    </aside>
  </div>
  <section class="ui-below" aria-label="${l==='da'?'Links og hjælp':'Links and help'}">
    <p class="ui-ad">${u.ad}</p>
    <div class="ui-guides">${u.links.slice(0,3).map(([href,title,desc],i)=>`<a href="/${l}/${href}/"><span class="ui-guide-icon" aria-hidden="true">${['▤','ⓘ','↗'][i]}</span><span><strong>${title}</strong><small>${desc}</small></span></a>`).join('')}</div>
    <details class="ui-faq"><summary>${t.faq}</summary><p>${t.guideText}</p>${[1,2,3,4,5].map(n=>`<details><summary>${t['q'+n]}</summary><p>${t['a'+n]}</p></details>`).join('')}</details>
  </section>`;
}
