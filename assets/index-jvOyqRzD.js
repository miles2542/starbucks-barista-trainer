(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const h of o)if(h.type==="childList")for(const p of h.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&a(p)}).observe(document,{childList:!0,subtree:!0});function i(o){const h={};return o.integrity&&(h.integrity=o.integrity),o.referrerPolicy&&(h.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?h.credentials="include":o.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function a(o){if(o.ep)return;o.ep=!0;const h=i(o);fetch(o.href,h)}})();const T=["short","tall","grande","venti"],k={short:"Short",tall:"Tall",grande:"Grande",venti:"Venti"},g=[{id:"whole",name:"Whole Milk (Default)",code:"WM"},{id:"nonfat",name:"Non-Fat Milk",code:"NF"},{id:"coconut",name:"Coconut Milk",code:"CO"},{id:"oat",name:"Oat Milk",code:"OM"},{id:"soy",name:"Soy Milk",code:"SM"},{id:"almond",name:"Almond Milk",code:"AM"}],Y=[{id:"middle_line",label:"Middle Line"},{id:"top_line",label:"Top Line"},{id:"6mm_below_top_line",label:"6mm Below Top Line"},{id:"logo_top",label:"Top of Logo"},{id:"12mm_rim",label:"12mm Rim"}],W=[{id:"logo_top",label:"Top of Logo"},{id:"12mm_rim",label:"12mm Rim"},{id:"6mm_rim",label:"6mm Rim"}],V=[{id:"Asian Dolce Sauce",label:"AD Sauce"},{id:"Mocha Sauce",label:"Mocha"},{id:"Vanilla Syrup",label:"Vanilla"},{id:"Classic Syrup",label:"Classic"}],N=[{topping:"whip_cream",pattern:"round_and_middle",label:"Whip Cream"},{topping:"caramel_drizzle",pattern:"7-7-2",label:"Caramel 7-7-2"},{topping:"cinnamon_powder",pattern:"3-4_shakes",label:"Cinnamon (3-4 Shakes)"},{topping:"coffee_powder",pattern:"3-4_shakes",label:"Coffee Powder (3-4 Shakes)"}],j=[{foamType:"scde_foam",label:"SCDE Foam to 6mm"},{foamType:"coconut_foam",label:"Coconut Foam to 6mm"}],y=[{id:"mocha_hot",code:"M",name:"Mocha",temp:"hot",shots:{short:1,tall:2,grande:2,venti:3},pumps:{short:2,tall:3,grande:4,venti:5},syrupType:"mocha_sauce",syrupName:"Mocha Sauce",stirSpoon:!0,steamTime:"1-3s (no foam)",vessel:"hot_cup",pitcherTarget:"size_line",cupMilkLine:"12mm_rim",iceTarget:null,topping:"whip_cream",toppingDetail:"Stir round, then top middle",lid:"flat_lid",pourSteps:[{type:"SYRUP",name:"Mocha Sauce",amountKey:"pumps"},{type:"SHOTS",amountKey:"shots",placement:"bottom"},{type:"ACTION",action:"STIR_SPOON",label:"Stir with Spoon"},{type:"STEAM_MILK",duration:"1-3s",foam:"no_foam",pitcherTarget:"size_line"},{type:"POUR_MILK",target:"12mm_rim"},{type:"TOPPING",topping:"whip_cream",pattern:"round_and_middle"},{type:"LID",lid:"flat_lid"}]},{id:"mocha_iced",code:"M",name:"Iced Mocha",temp:"iced",shots:{short:1,tall:2,grande:2,venti:3},pumps:{short:2,tall:3,grande:4,venti:5},syrupType:"mocha_sauce",syrupName:"Mocha Sauce",stirSpoon:!0,steamTime:null,vessel:"cold_cup",cupMilkLine:"top_line",iceTarget:"6mm_rim",topping:"whip_cream",toppingDetail:"Stir round, then top middle",lid:"dome_cap",pourSteps:[{type:"SYRUP",name:"Mocha Sauce",amountKey:"pumps"},{type:"SHOTS",amountKey:"shots",placement:"bottom"},{type:"ACTION",action:"STIR_SPOON",label:"Stir with Spoon"},{type:"POUR_MILK",target:"top_line"},{type:"ADD_ICE",target:"6mm_rim"},{type:"TOPPING",topping:"whip_cream",pattern:"round_and_middle"},{type:"LID",lid:"dome_cap"}]},{id:"caramel_macchiato_hot",code:"CM",name:"Caramel Macchiato",temp:"hot",shots:{short:1,tall:2,grande:2,venti:3},pumps:{short:1,tall:2,grande:3,venti:4},syrupType:"vanilla_syrup",syrupName:"Vanilla Syrup",stirSpoon:!1,steamTime:"1-3s (standard)",vessel:"hot_cup",pitcherTarget:"size_line",cupMilkLine:"12mm_rim",iceTarget:null,topping:"caramel_drizzle",toppingDetail:"7-7-2 (7 vertical, 7 horizontal, 2 rounds)",lid:"flat_lid",pourSteps:[{type:"SYRUP",name:"Vanilla Syrup",amountKey:"pumps"},{type:"STEAM_MILK",duration:"1-3s",foam:"standard",pitcherTarget:"size_line"},{type:"POUR_MILK",target:"12mm_rim"},{type:"SHOTS",amountKey:"shots",placement:"top"},{type:"TOPPING",topping:"caramel_drizzle",pattern:"7-7-2"},{type:"LID",lid:"flat_lid"}]},{id:"caramel_macchiato_iced",code:"CM",name:"Iced Caramel Macchiato",temp:"iced",shots:{short:1,tall:2,grande:2,venti:3},pumps:{short:1,tall:2,grande:3,venti:4},syrupType:"vanilla_syrup",syrupName:"Vanilla Syrup",stirSpoon:!1,steamTime:null,vessel:"cold_cup",cupMilkLine:"top_line",iceTarget:"12mm_rim",topping:"caramel_drizzle",toppingDetail:"7-7-2 (7 vertical, 7 horizontal, 2 rounds)",lid:"flat_lid",pourSteps:[{type:"SYRUP",name:"Vanilla Syrup",amountKey:"pumps"},{type:"POUR_MILK",target:"top_line"},{type:"ADD_ICE",target:"12mm_rim"},{type:"SHOTS",amountKey:"shots",placement:"top"},{type:"TOPPING",topping:"caramel_drizzle",pattern:"7-7-2"},{type:"LID",lid:"flat_lid"}]},{id:"scde_iced",code:"SCDE",name:"Salted Caramel Cold Foam Dolce Espresso",temp:"iced",shots:{short:1,tall:2,grande:3,venti:4},pumps:{short:1,tall:2,grande:3,venti:4},syrupType:"dolce_sauce",syrupName:"Asian Dolce Sauce",stirSpoon:!1,steamTime:null,vessel:"cold_cup",cupMilkLine:null,iceTarget:"logo_top",topping:"cinnamon_powder",toppingDetail:"3-4 shakes of cinnamon powder on top",lid:"flat_lid",pourSteps:[{type:"SYRUP",name:"Asian Dolce Sauce",amountKey:"pumps"},{type:"SHOTS",amountKey:"shots",placement:"bottom"},{type:"ACTION",action:"SWIRL_CUP",label:"Swirl Cup to Mix"},{type:"ADD_ICE",target:"logo_top"},{type:"POUR_FOAM",foamType:"scde_foam",target:"6mm_rim"},{type:"TOPPING",topping:"cinnamon_powder",pattern:"3-4_shakes"},{type:"LID",lid:"flat_lid"}]},{id:"cde_iced",code:"CDE",name:"Coconut Dolce Espresso",temp:"iced",shots:{short:1,tall:2,grande:3,venti:4},pumps:{short:1,tall:2,grande:3,venti:4},syrupType:"dolce_sauce",syrupName:"Asian Dolce Sauce",stirSpoon:!0,steamTime:null,vessel:"cold_cup",cupMilkLine:"middle_line",iceTarget:"logo_top",topping:null,lid:"flat_lid",pourSteps:[{type:"SYRUP",name:"Asian Dolce Sauce",amountKey:"pumps"},{type:"SHOTS",amountKey:"shots",placement:"bottom"},{type:"ACTION",action:"STIR_SPOON",label:"Mix/Stir"},{type:"POUR_MILK",milkCode:"CO",target:"middle_line"},{type:"ADD_ICE",target:"logo_top"},{type:"POUR_FOAM",foamType:"coconut_foam",target:"6mm_rim"},{type:"LID",lid:"flat_lid"}]},{id:"adl_hot",code:"ADL",name:"Asian Dolce Latte",temp:"hot",shots:{short:1,tall:2,grande:3,venti:4},pumps:{short:2,tall:3,grande:4,venti:5},syrupType:"dolce_sauce",syrupName:"Asian Dolce Sauce",stirSpoon:!0,steamTime:"1-3s (no foam)",vessel:"hot_cup",pitcherTarget:"size_line",cupMilkLine:"logo_top",iceTarget:null,topping:"whip_cream",toppingDetail:"Whip Cream + 3-4 shakes coffee powder",lid:"flat_lid",pourSteps:[{type:"SYRUP",name:"Asian Dolce Sauce",amountKey:"pumps"},{type:"POUR_WATER",target:"half_cup",label:"Hot Water to Half Cup"},{type:"ACTION",action:"STIR_SPOON",label:"Stir AD Sauce with Hot Water"},{type:"STEAM_MILK",milkCode:"NF",duration:"1-3s",foam:"no_foam",pitcherTarget:"size_line"},{type:"POUR_MILK",milkCode:"NF",target:"logo_top"},{type:"SHOTS",amountKey:"shots",placement:"bottom"},{type:"TOPPING",topping:"whip_cream",pattern:"round_and_middle"},{type:"TOPPING",topping:"coffee_powder",pattern:"3-4_shakes"},{type:"LID",lid:"flat_lid"}]},{id:"adl_iced",code:"ADL",name:"Iced Asian Dolce Latte",temp:"iced",shots:{short:1,tall:2,grande:3,venti:4},pumps:{short:2,tall:3,grande:4,venti:5},syrupType:"dolce_sauce",syrupName:"Asian Dolce Sauce",stirSpoon:!0,steamTime:null,vessel:"cold_cup",cupMilkLine:"6mm_below_top_line",iceTarget:"12mm_rim",topping:"whip_cream",toppingDetail:"Whip Cream + 3-4 shakes coffee powder",lid:"dome_cap",pourSteps:[{type:"SYRUP",name:"Asian Dolce Sauce",amountKey:"pumps"},{type:"POUR_MILK",milkCode:"NF",target:"6mm_below_top_line"},{type:"ACTION",action:"STIR_SPOON",label:"Stir with Spoon"},{type:"ADD_ICE",target:"12mm_rim"},{type:"SHOTS",amountKey:"shots",placement:"bottom"},{type:"TOPPING",topping:"whip_cream",pattern:"round_and_middle"},{type:"TOPPING",topping:"coffee_powder",pattern:"3-4_shakes"},{type:"LID",lid:"dome_cap"}]}],B="sbux_cloud_sync_code",F="https://starbucks-barista-sync-default-rtdb.firebaseio.com/sync";function w(){return localStorage.getItem(B)||""}function Q(t){const e=t.trim().toUpperCase().replace(/[^A-Z0-9_-]/g,"");return localStorage.setItem(B,e),e}async function x(){const t=w();if(!t)return{success:!1,reason:"No sync code set"};const e=E(),i=P(),a={srsData:e,stats:i,updatedAt:Date.now()};try{const o=await fetch(`${F}/${t}.json`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});return o.ok?{success:!0,timestamp:a.updatedAt}:{success:!1,reason:`HTTP ${o.status}`}}catch(o){return console.warn("Cloud sync push error:",o),{success:!1,reason:o.message}}}async function R(){const t=w();if(!t)return{success:!1,reason:"No sync code set"};try{const e=await fetch(`${F}/${t}.json`);if(e.ok){const i=await e.json();return i&&i.srsData?(q(i.srsData),i.stats&&Z(i.stats),{success:!0,data:i}):{success:!1,reason:"No cloud data found for code"}}return{success:!1,reason:`HTTP ${e.status}`}}catch(e){return console.warn("Cloud sync pull error:",e),{success:!1,reason:e.message}}}const L={SRS_DATA:"sbux_srs_data_v2",STATS:"sbux_stats_v2",SETTINGS:"sbux_settings_v2"};function E(){try{const t=localStorage.getItem(L.SRS_DATA);return t?JSON.parse(t):{}}catch(t){return console.error("Failed to load SRS data",t),{}}}function q(t){try{localStorage.setItem(L.SRS_DATA,JSON.stringify(t)),x()}catch(e){console.error("Failed to save SRS data",e)}}function P(){try{const t=localStorage.getItem(L.STATS);return t?JSON.parse(t):{totalDrills:0,correctDrills:0,streak:0,history:[]}}catch{return{totalDrills:0,correctDrills:0,streak:0,history:[]}}}function Z(t){try{localStorage.setItem(L.STATS,JSON.stringify(t))}catch(e){console.error("Failed to save stats",e)}}function H(t,e,i={}){const a=P();a.totalDrills+=1,e?(a.correctDrills+=1,a.streak+=1):a.streak=0,a.history.unshift({timestamp:Date.now(),itemKey:t,isSuccess:e,...i}),a.history.length>100&&(a.history=a.history.slice(0,100));try{localStorage.setItem(L.STATS,JSON.stringify(a)),x()}catch(o){console.error("Failed to save stats",o)}return a}function J(){localStorage.removeItem(L.SRS_DATA),localStorage.removeItem(L.STATS),x()}function X(t,e){return`${t}:${e}`}function U(t,e,i){const a=E();a[t]||(a[t]={easeFactor:2.5,errorCount:0,drillsSinceLastSeen:0,starvationLimit:8,sizes:{}});const o=a[t];o.sizes||(o.sizes={});const h=o.sizes[e]||{repetitions:0,easeFactor:2.5,interval:1,errorCount:0};let{repetitions:p,easeFactor:s,interval:r,errorCount:n}=h;const c=s;i>=3?(p===0?r=2:p===1?r=7:r=Math.round(r*(s*1.2)),p+=1):(p=0,r=1,n+=1),s=s+(.1-(5-i)*(.08+(5-i)*.02)),s<1.3&&(s=1.3),o.sizes[e]={repetitions:p,easeFactor:s,interval:r,errorCount:n};const f=s-c;o.easeFactor=Math.max(1.3,o.easeFactor+f*.6),i<3?o.errorCount+=1:o.errorCount=Math.max(0,o.errorCount-.5);for(const u of T)u!==e&&(o.sizes[u]||(o.sizes[u]={repetitions:0,easeFactor:2.5,interval:1,errorCount:0}),o.sizes[u].easeFactor=Math.max(1.3,o.sizes[u].easeFactor+f*.3));for(const u of y)a[u.id]||(a[u.id]={easeFactor:2.5,errorCount:0,drillsSinceLastSeen:0,starvationLimit:8,sizes:{}}),u.id===t?(a[u.id].drillsSinceLastSeen=0,i>=3?a[u.id].starvationLimit=Math.min(25,a[u.id].starvationLimit+2):a[u.id].starvationLimit=Math.max(4,a[u.id].starvationLimit-3)):a[u.id].drillsSinceLastSeen+=1;return q(a),o}function O(){const t=E();for(const c of y){t[c.id]||(t[c.id]={easeFactor:2.5,errorCount:0,drillsSinceLastSeen:0,starvationLimit:8,sizes:{}});const f=t[c.id];for(const u of T)f.sizes[u]||(f.sizes[u]={repetitions:0,easeFactor:2.5,interval:1,errorCount:0})}let e=null,i=0;for(const c of y){const f=t[c.id];if(f.drillsSinceLastSeen>=f.starvationLimit){const u=f.drillsSinceLastSeen-f.starvationLimit;u>=i&&(i=u,e=c)}}let a=e;if(!a){const c=y.map(d=>{const S=t[d.id],b=1/S.easeFactor*(1+S.errorCount*2)*(1+S.drillsSinceLastSeen*.25);return{recipe:d,weight:b}}),f=c.reduce((d,S)=>d+S.weight,0);let u=Math.random()*f;for(const d of c){if(u<=d.weight){a=d.recipe;break}u-=d.weight}a||(a=c[0].recipe)}const o=t[a.id],h=T.map(c=>{const f=o.sizes[c];let u=1/f.easeFactor*(1+f.errorCount*1.5);return f.repetitions===0&&(u*=1.8),c==="short"&&(u*=.1),{size:c,weight:u}}),p=h.reduce((c,f)=>c+f.weight,0);let s=Math.random()*p,r="grande";for(const c of h){if(s<=c.weight){r=c.size;break}s-=c.weight}const n=X(a.id,r);return{recipe:a,size:r,itemKey:n}}class ee{constructor(e,i){this.container=e,this.onComplete=i,this.currentDrill=null}startNewDrill(e){this.currentDrill=e,this.render()}render(){if(!this.currentDrill)return;const{recipe:e,size:i}=this.currentDrill,a=e.temp==="hot";this.container.innerHTML=`
      <div class="quiz-card card-glass">
        <div class="quiz-header">
          <div class="quiz-meta-row">
            <div>
              <span class="quiz-badge ${e.temp}">${e.temp.toUpperCase()}</span>
              <span class="quiz-size">${k[i]}</span>
            </div>
            <button id="refreshQuizBtn" class="btn btn-secondary btn-sm" title="Skip to another drink">
              🔄 Refresh Drink
            </button>
          </div>
          <h2 class="quiz-title">${e.name} (${e.code})</h2>
        </div>

        <form id="quizForm" class="quiz-form">
          <div class="form-grid">
            <!-- Q-Shots -->
            <div class="form-group">
              <label for="shotsInput">Q-Shots Count:</label>
              <input type="number" id="shotsInput" min="0" max="10" required autofocus placeholder="e.g. 2">
            </div>

            <!-- Classic / Syrup Pumps -->
            <div class="form-group">
              <label for="pumpsInput">${e.syrupName} Pumps:</label>
              <input type="number" id="pumpsInput" min="0" max="10" required placeholder="e.g. 3">
            </div>

            <!-- Flavor Syrup Rule check if applicable -->
            ${e.code==="CM"?`
              <div class="form-group">
                <label for="cmFlavorSelect">CM Flavor Syrup Constraint:</label>
                <select id="cmFlavorSelect" required>
                  <option value="">-- Select Flavor --</option>
                  <option value="Vanilla">Vanilla Syrup Only</option>
                  <option value="Caramel">Caramel Syrup</option>
                  <option value="Hazelnut">Hazelnut Syrup</option>
                  <option value="Any">Any Flavor Syrup</option>
                </select>
              </div>
            `:""}

            <!-- Steam Milk Duration (if hot) -->
            ${a?`
              <div class="form-group">
                <label for="steamInput">Milk Steam Time:</label>
                <select id="steamInput" required>
                  <option value="">-- Select Steam Time --</option>
                  <option value="1-3s (no foam)">1-3s (no foam)</option>
                  <option value="1-3s (standard)">1-3s (standard foam)</option>
                  <option value="3-5s (extra foam)">3-5s (extra foam)</option>
                  <option value="No Steam">No Steam (Cold Pour)</option>
                </select>
              </div>
            `:""}

            <!-- Special Action / Stir Rule -->
            ${e.stirSpoon?`
              <div class="form-group full-width">
                <label class="checkbox-label">
                  <input type="checkbox" id="stirSpoonCheck">
                  Requires Stirring/Mixing with Spoon
                </label>
              </div>
            `:""}
          </div>

          <div class="quiz-actions">
            <button type="submit" class="btn btn-primary btn-lg full-width">Submit Answer [Enter]</button>
          </div>
        </form>

        <div id="quizResult" class="quiz-result hidden"></div>
      </div>
    `;const o=this.container.querySelector("#refreshQuizBtn");o&&o.addEventListener("click",()=>{this.onComplete&&this.onComplete()}),this.container.querySelector("#quizForm").addEventListener("submit",p=>{p.preventDefault(),this.evaluateAnswer()})}evaluateAnswer(){const{recipe:e,size:i,itemKey:a}=this.currentDrill,o=e.temp==="hot",h=parseInt(this.container.querySelector("#shotsInput").value,10),p=parseInt(this.container.querySelector("#pumpsInput").value,10),s=e.shots[i],r=e.pumps[i];let n=!0;const c=[];if(h!==s&&(n=!1,c.push(`Shots: Expected ${s}, got ${h}`)),p!==r&&(n=!1,c.push(`${e.syrupName}: Expected ${r} pumps, got ${p}`)),e.code==="CM"&&this.container.querySelector("#cmFlavorSelect").value!=="Vanilla"&&(n=!1,c.push("CM Syrup Rule: Caramel Macchiato MUST use Vanilla Syrup only!")),o){const d=this.container.querySelector("#steamInput").value;d!==e.steamTime&&(n=!1,c.push(`Steam Time: Expected '${e.steamTime}', got '${d}'`))}e.stirSpoon&&(this.container.querySelector("#stirSpoonCheck").checked||(n=!1,c.push(`Stir Rule: ${e.name} MUST be stirred with spoon!`)));const f=n?5:0;U(e.id,i,f),H(a,n,{mode:"mode1",errors:c});const u=this.container.querySelector("#quizResult");u.classList.remove("hidden"),n?(u.className="quiz-result result-success",u.innerHTML=`
        <div class="result-icon">✓</div>
        <h3>EXCELLENT! PERFECT RECALL!</h3>
        <p>${e.name} (${k[i]}): ${s} shots, ${r} pumps ${e.syrupName}${o?`, Steam: ${e.steamTime}`:""}.</p>
        <button id="nextDrillBtn" class="btn btn-accent mt-4">Next Question →</button>
      `):(u.className="quiz-result result-error",u.innerHTML=`
        <div class="result-icon">✗</div>
        <h3>MISSED SPECIFICATIONS!</h3>
        <ul class="error-list">
          ${c.map(d=>`<li>${d}</li>`).join("")}
        </ul>
        <div class="correction-box">
          <strong>Correct Recipe Spec:</strong><br>
          Shots: ${s} | ${e.syrupName}: ${r} pumps
          ${o?`| Steam: ${e.steamTime}`:""}
          ${e.stirSpoon?"| Requires Spoon Stirring":""}
        </div>
        <button id="nextDrillBtn" class="btn btn-accent mt-4">Try Next →</button>
      `),this.container.querySelector("#nextDrillBtn").focus(),this.container.querySelector("#nextDrillBtn").addEventListener("click",()=>{this.onComplete&&this.onComplete()})}}function te(){const t=Math.random();return t<.05?"short":t<.4?"tall":t<.8?"grande":"venti"}function se(){const t=Math.random()<.1,e=y[Math.floor(Math.random()*y.length)],i=te(),a={recipe:e,size:i,isModified:t,milk:g[0],shotsModifier:0,syrupModifier:0,requestedSyrupName:e.syrupName,ticketBox:{decaf:"",shots:"",syrup:"",milk:"",custom:"",drink:e.code}};if(e.code==="CM"&&(Math.random()<.5?(a.requestedSyrupName="Classic Syrup",a.ticketBox.syrup="CL"):(a.requestedSyrupName="Vanilla Syrup",a.ticketBox.syrup="VN")),e.code==="CDE"&&(a.milk=g.find(r=>r.id==="coconut")||g[0],a.ticketBox.milk="CO"),t){const r=Math.floor(Math.random()*3);if(r===0&&e.code!=="CDE"){const n=g[2+Math.floor(Math.random()*(g.length-2))];a.milk=n,a.ticketBox.milk=n.code}else r===1?(a.shotsModifier=1,a.ticketBox.shots="+1 Shot"):r===2&&(a.syrupModifier=1,a.ticketBox.syrup=(a.ticketBox.syrup?a.ticketBox.syrup+" ":"")+"+1 Pump")}const o=["Ms Quyen","Alex M.","David K.","Sarah T.","John B.","Emma R."],h=o[Math.floor(Math.random()*o.length)],p=new Date().toTimeString().split(" ")[0],s=String(Math.floor(Math.random()*9e9)+1e9);return a.meta={customerName:h,tempAndSize:`${e.temp==="iced"?"Iced":"Hot"} / ${i.charAt(0).toUpperCase()+i.slice(1)}`,time:p,orderNo:s,itemCount:"1 of 1"},a}function ie(t){const{meta:e,ticketBox:i}=t;return`
    <div class="ticket-sticker">
      <div class="ticket-brand">STARBUCKS<sup>®</sup></div>
      <div class="ticket-header">
        <div class="customer-name">${e.customerName}</div>
        <div class="temp-size">${e.tempAndSize}</div>
      </div>

      <div class="ticket-box-grid">
        <div class="box-cell">
          <span class="box-label">Decaf</span>
          <span class="box-value">${i.decaf}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Shots</span>
          <span class="box-value">${i.shots}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Syrup</span>
          <span class="box-value">${i.syrup}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Milk</span>
          <span class="box-value">${i.milk}</span>
        </div>
        <div class="box-cell">
          <span class="box-label">Custom</span>
          <span class="box-value">${i.custom}</span>
        </div>
        <div class="box-cell drink-code-cell">
          <span class="box-label">Drink</span>
          <span class="box-value drink-code">${i.drink}</span>
        </div>
      </div>

      <div class="ticket-footer">
        <div class="order-summary">${t.recipe.name} (${t.size.toUpperCase()})</div>
        <div class="meta-row">Time ordered: ${e.time}</div>
        <div class="meta-row">Order No: ${e.orderNo}</div>
        <div class="meta-row">To Go</div>
        <div class="meta-row">${e.itemCount}</div>
      </div>
    </div>
  `}function D(t=40){const e=t*1.02125;return`
    <svg aria-hidden="true" focusable="false" width="${t}" height="${e}" viewBox="0 0 72 73.53" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle fill="#ffffff" cx="36" cy="36" r="36"></circle>
      <path fill="#006241" d="M39.62 15.56c-.32-.06-1.84-.31-3.62-.31s-3.3.26-3.62.31c-.18.03-.25-.14-.11-.25.12-.09 3.73-2.84 3.73-2.84s3.61 2.75 3.73 2.84c.14.1.07.28-.11.25m-6.23 17.83s-.19.07-.24.24c.76.58 1.28 1.9 2.85 1.9s2.1-1.32 2.85-1.9c-.05-.17-.24-.24-.24-.24s-.99.23-2.61.23-2.61-.23-2.61-.23M36 31.17c-.44 0-.54-.17-.83-.16-.29 0-.84.23-.96.44 0 .11.05.2.12.28.64.1.93.45 1.67.45s1.03-.36 1.67-.45c.08-.08.12-.18.12-.28-.12-.21-.67-.43-.96-.44-.3 0-.39.16-.83.16m35.94 6.8c-.05.86-.12 1.71-.23 2.56-4.07.68-5.53-2.96-9.7-2.78.25.88.45 1.79.61 2.71 3.45 0 4.83 3.22 8.66 2.74q-.3 1.47-.72 2.91c-3.03.3-4.09-2.71-7.6-2.63.03.5.04 1 .04 1.51 0 .28 0 .56-.02.84 2.99-.04 3.96 2.73 6.81 2.6-.36.97-.76 1.91-1.19 2.84-2.05-.11-2.75-2.74-5.86-2.53-.09.67-.21 1.34-.36 1.99 2.71-.19 3.29 2.3 5.22 2.5-.49.9-1.02 1.78-1.59 2.63-1.15-.61-2.14-2.47-4.32-2.58.22-.69.42-1.38.59-2.1-1.93 0-4.14-.75-5.99-2.44.6-3.42-4.7-6.89-4.7-9.39 0-2.71 1.37-4.22 1.37-7.88 0-2.72-1.32-5.67-3.31-7.68-.39-.39-.78-.71-1.23-.99 1.83 2.26 3.23 4.95 3.23 8.05 0 3.45-1.61 5.27-1.61 8.45s4.65 5.94 4.65 9.22c0 1.29-.41 2.55-1.77 5.03 2.09 2.09 4.81 3.23 6.57 3.23.57 0 .88-.17 1.08-.62.18-.39.34-.78.5-1.17 1.89.07 2.76 1.79 3.8 2.48-.57.77-1.18 1.52-1.81 2.24-.7-.78-1.65-2.09-3.03-2.45-.25.48-.51.96-.79 1.42 1.19.32 2 1.52 2.63 2.31-.68.7-1.39 1.38-2.12 2.03-.46-.71-1.18-1.62-1.98-2.11-.29.4-.6.79-.92 1.17.68.46 1.29 1.29 1.68 1.97-.85.68-1.73 1.33-2.64 1.94-.45-3.66-5.44-6.16-4.1-10.41-.44.75-.97 1.69-.97 2.81 0 3.07 3.27 5.51 3.53 8.56-.68.4-1.37.79-2.08 1.15-.12-3.36-3.58-7.02-3.58-9.78 0-3.07 4.03-6.16 4.03-9.79s-4.64-6.14-4.64-9.33 1.97-5.02 1.97-9.1c0-2.99-1.42-6.02-3.61-7.95-.39-.34-.77-.62-1.23-.85 2.07 2.48 3.27 4.74 3.27 8.15 0 3.84-2.26 5.97-2.26 9.73s4.55 5.85 4.55 9.35-4.24 6.46-4.24 10.06c0 3.27 3.74 6.54 3.79 10.43-.82.36-1.65.68-2.5.98.48-3.93-3.73-7.97-3.73-11.18 0-3.5 4.4-6.51 4.4-10.29s-4.47-5.53-4.47-9.41 2.75-6.02 2.75-10.3c0-3.34-1.65-6.34-4.06-8.2l-.15-.12c-.23-.17-.41.04-.25.23 1.7 2.13 2.61 4.28 2.61 7.46 0 3.92-3.15 7.1-3.15 10.89 0 4.48 4.23 5.76 4.23 9.43s-4.54 6.61-4.54 10.51c0 3.62 4.3 7.63 3.56 11.81-.86.22-1.74.41-2.62.57.8-5.2-3.41-8.93-3.41-12.33 0-3.68 4.7-6.96 4.7-10.56 0-3.39-3.37-4.5-3.82-7.97-.06-.47-.44-.82-.97-.74-.69.12-1.56.58-2.94.58s-2.26-.45-2.95-.58c-.52-.09-.9.26-.96.74-.44 3.47-3.82 4.58-3.82 7.97 0 3.6 4.7 6.88 4.7 10.56 0 3.4-4.21 7.13-3.41 12.33-.88-.16-1.76-.35-2.62-.57-.74-4.18 3.56-8.19 3.56-11.81 0-3.9-4.54-6.84-4.54-10.51s4.23-4.95 4.23-9.43c0-3.8-3.15-6.98-3.15-10.89 0-3.19.91-5.34 2.62-7.46.16-.2-.03-.4-.25-.23l-.15.12c-2.41 1.86-4.05 4.86-4.05 8.2 0 4.28 2.75 6.43 2.75 10.3s-4.47 5.63-4.47 9.41 4.4 6.79 4.4 10.29c0 3.2-4.21 7.25-3.73 11.18-.85-.3-1.68-.62-2.5-.98.06-3.88 3.79-7.16 3.79-10.43 0-3.6-4.24-6.55-4.24-10.06s4.55-5.59 4.55-9.35-2.26-5.89-2.26-9.73c0-3.42 1.2-5.67 3.27-8.15-.46.24-.84.51-1.23.85-2.19 1.93-3.62 4.96-3.62 7.95 0 4.08 1.98 5.91 1.98 9.1s-4.64 5.7-4.64 9.33 4.03 6.71 4.03 9.79c0 2.76-3.46 6.42-3.58 9.78-.71-.36-1.4-.74-2.08-1.15.26-3.05 3.53-5.49 3.53-8.56 0-1.12-.53-2.06-.97-2.81 1.35 4.24-3.64 6.75-4.09 10.41-.91-.61-1.79-1.25-2.64-1.94.39-.68.99-1.51 1.68-1.97-.32-.38-.63-.77-.92-1.17-.8.49-1.52 1.4-1.98 2.11-.73-.65-1.44-1.32-2.12-2.03.63-.79 1.44-1.99 2.63-2.31-.28-.46-.54-.94-.78-1.42-1.38.36-2.33 1.67-3.03 2.45-.63-.72-1.24-1.47-1.81-2.24 1.05-.69 1.91-2.41 3.81-2.48.16.39.32.79.5 1.17.21.45.51.62 1.08.62 1.76 0 4.48-1.14 6.57-3.23-1.36-2.48-1.77-3.74-1.77-5.03 0-3.28 4.66-6.04 4.66-9.22s-1.61-5-1.61-8.45c0-3.11 1.4-5.79 3.23-8.05-.45.28-.85.6-1.23.99-1.99 2.02-3.31 4.96-3.31 7.68 0 3.66 1.37 5.17 1.37 7.88 0 2.5-5.3 5.98-4.7 9.39-1.85 1.69-4.06 2.44-5.99 2.44.17.71.36 1.41.59 2.1-2.18.12-3.17 1.97-4.32 2.58-.56-.85-1.1-1.73-1.59-2.63 1.94-.2 2.52-2.69 5.22-2.5-.14-.66-.26-1.32-.36-1.99-3.11-.21-3.82 2.41-5.86 2.53-.44-.93-.83-1.87-1.19-2.84 2.85.13 3.82-2.63 6.81-2.6 0-.28-.01-.56-.01-.84 0-.51.02-1.01.04-1.51-3.5-.08-4.57 2.93-7.6 2.63q-.42-1.44-.72-2.91c3.83.47 5.21-2.74 8.66-2.74.15-.92.36-1.82.61-2.71-4.17-.18-5.63 3.45-9.71 2.78-.11-.84-.18-1.7-.23-2.56 4.74.53 6.51-3.36 10.82-2.89.41-1.03.88-2.03 1.41-2.99-5.41-.95-7.24 3.57-12.27 2.88C.56 15.57 16.46 0 36 0s35.44 15.57 35.98 34.97c-5.03.69-6.87-3.83-12.28-2.88.53.96 1.01 1.96 1.41 2.99 4.31-.48 6.09 3.42 10.82 2.89Zm-51.42-15.1c-2.65-1.08-5.86-.83-8.6.93-.42-2.55-1.81-4.81-3.78-6.18-.27-.19-.55 0-.53.31C8.03 23.32 4.88 28 1 32.11c3.99 1.2 7.39-3.94 12.57-2.14 1.86-2.77 4.22-5.17 6.95-7.09ZM36 19.62c-3.34 0-6.14 1.89-6.87 4.33-.06.19.02.31.24.21.6-.27 1.29-.4 2.03-.4 1.36 0 2.56.5 3.27 1.37.32 1.04.34 2.54-.01 3.39-.56-.12-.76-.56-1.31-.56s-.97.39-1.9.39-1.04-.44-1.65-.44c-.72 0-.85.74-.85 1.58 0 3.72 3.42 8.85 7.06 8.85s7.06-5.12 7.06-8.85c0-.84-.17-1.55-.92-1.65-.37.27-.72.51-1.58.51-.93 0-1.19-.39-1.73-.39-.66 0-.59 1.39-1.38 1.47-.52-1.26-.55-2.87-.11-4.31.71-.87 1.91-1.37 3.27-1.37.74 0 1.43.13 2.03.4.22.1.29-.02.24-.21-.73-2.44-3.53-4.33-6.87-4.33Zm5.32 5.34c-.8 0-1.74.25-2.33.9-.06.18-.06.44.03.62 1.45-.5 2.74-.52 3.35.17.33-.3.44-.57.44-.88 0-.48-.49-.82-1.48-.82Zm-11.69 1.7c.7-.7 2.18-.67 3.71-.11.07-.76-1.3-1.6-2.66-1.6-.99 0-1.48.33-1.48.82 0 .31.11.58.44.88Zm23.03-12.6c-2.64.19-4.93 1.09-6.78 2.6.79-2.23 1.79-4.18 3.05-6.08-3.36.36-6.17 1.59-8.21 3.68l-1.61-4.21 3.56-3.15-4.77-.34L36 2.13l-1.9 4.43-4.77.34 3.56 3.15-1.6 4.21c-2.05-2.1-4.86-3.33-8.22-3.68 1.26 1.89 2.26 3.84 3.05 6.08-1.85-1.51-4.14-2.42-6.79-2.6 1.58 2.04 2.99 4.2 4.03 6.54.12.26.37.35.64.21C27.61 19.02 31.69 18 36 18s8.38 1.01 12 2.81c.27.13.52.05.64-.21 1.04-2.33 2.44-4.5 4.03-6.54Zm5.76 15.9C63.6 28.17 67 33.3 70.99 32.1c-3.87-4.11-7.02-8.79-6.61-14.18.03-.32-.26-.5-.53-.31-1.97 1.37-3.36 3.63-3.78 6.18-2.74-1.76-5.95-2.01-8.6-.93 2.73 1.91 5.09 4.32 6.95 7.09Z"></path>
      <path fill="#006241" d="M59.33 67.54c1.63 0 2.99 1.29 2.99 2.99s-1.37 2.99-2.99 2.99-2.99-1.29-2.99-2.99 1.36-2.99 2.99-2.99m0 5.55c1.37 0 2.46-1.11 2.46-2.56s-1.1-2.55-2.46-2.55-2.46 1.11-2.46 2.55 1.08 2.56 2.46 2.56m-1.14-4.31h1.32c.83 0 1.22.33 1.22 1s-.4.9-.92.96l1.01 1.54h-.57l-.95-1.5h-.57v1.5h-.53v-3.5Zm.53 1.56h.55c.47 0 .93-.02.93-.59 0-.48-.42-.54-.78-.54h-.7v1.12Z"></path>
    </svg>
  `}function ae(t=0,e=0,i=null){return`
    <div class="vessel-container cold-cup-container">
      <div class="vessel-label">COLD CUP</div>
      <svg class="vessel-svg cold-cup-svg" viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="milkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#f1f5f9" stop-opacity="0.95" />
          </linearGradient>
          <linearGradient id="iceGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.75" />
            <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.75" />
          </linearGradient>
          <clipPath id="coldCupClip">
            <polygon points="35,280 165,280 180,40 20,40" />
          </clipPath>
        </defs>

        <!-- Outer Cup Shell -->
        <polygon points="35,280 165,280 180,40 20,40" fill="rgba(255,255,255,0.06)" stroke="var(--vessel-stroke)" stroke-width="2.5" />
        <!-- Cup Mouth Rim -->
        <ellipse cx="100" cy="40" rx="80" ry="8" fill="rgba(255,255,255,0.15)" stroke="var(--vessel-stroke)" stroke-width="2" />

        <!-- Liquid Fill Layer -->
        <g clip-path="url(#coldCupClip)">
          ${t>0?`
            <rect x="0" y="${280-240*(t/100)}" width="200" height="${240*(t/100)}" fill="url(#milkGrad)" />
          `:""}
          ${e>0?`
            <rect x="0" y="${280-240*(e/100)}" width="200" height="${240*(e/100)}" fill="url(#iceGrad)" />
          `:""}
        </g>

        <!-- Official Starbucks Siren Logo in Middle -->
        <g transform="translate(64, 124)">
          ${D(72)}
        </g>

        <!-- Cup Fill Lines -->
        <!-- 6mm Rim Line (Y = 55) -->
        <line x1="22" y1="55" x2="178" y2="55" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2" class="line-marker ${i==="6mm_rim"?"active-target":""}" data-line="6mm_rim" />
        <text x="183" y="58" class="line-text red-text">6mm Rim</text>

        <!-- 12mm Rim Line (Y = 70) -->
        <line x1="24" y1="70" x2="176" y2="70" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 2" class="line-marker ${i==="12mm_rim"?"active-target":""}" data-line="12mm_rim" />
        <text x="183" y="73" class="line-text amber-text">12mm Rim</text>

        <!-- Top Line (Y = 100) -->
        <line x1="26" y1="100" x2="174" y2="100" stroke="#1e293b" stroke-width="3" class="line-marker ${i==="top_line"?"active-target":""}" data-line="top_line" />
        <text x="183" y="104" class="line-text">Top Line</text>

        <!-- 6mm Below Top Line (Y = 114) -->
        <line x1="27" y1="114" x2="173" y2="114" stroke="#ec4899" stroke-width="2.5" stroke-dasharray="3 2" class="line-marker ${i==="6mm_below_top_line"?"active-target":""}" data-line="6mm_below_top_line" />
        <text x="183" y="118" class="line-text pink-text">6mm Below Top</text>

        <!-- Logo Top Line (Y = 128) -->
        <line x1="28" y1="128" x2="172" y2="128" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3 2" class="line-marker ${i==="logo_top"?"active-target":""}" data-line="logo_top" />
        <text x="183" y="132" class="line-text blue-text">Logo Top</text>

        <!-- Middle Line (Y = 160) -->
        <line x1="30" y1="160" x2="170" y2="160" stroke="#1e293b" stroke-width="3" class="line-marker ${i==="middle_line"?"active-target":""}" data-line="middle_line" />
        <text x="183" y="164" class="line-text">Mid Line</text>

        <!-- Bottom Line (Y = 220) -->
        <line x1="33" y1="220" x2="167" y2="220" stroke="#1e293b" stroke-width="3" class="line-marker ${i==="bottom_line"?"active-target":""}" data-line="bottom_line" />
        <text x="183" y="224" class="line-text">Bot Line</text>
      </svg>
    </div>
  `}function oe(t=0,e=null){return`
    <div class="vessel-container pitcher-container">
      <div class="vessel-label">STEAMING PITCHER</div>
      <svg class="vessel-svg pitcher-svg" viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#64748b" />
            <stop offset="30%" stop-color="#cbd5e1" />
            <stop offset="70%" stop-color="#94a3b8" />
            <stop offset="100%" stop-color="#475569" />
          </linearGradient>
          <linearGradient id="steamedMilkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="90%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#f1f5f9" />
          </linearGradient>
          <clipPath id="pitcherClip">
            <!-- Metallic Pitcher Body Outline -->
            <path d="M 40,260 L 160,260 L 175,80 L 195,50 L 170,50 L 30,50 L 40,260 Z" />
          </clipPath>
        </defs>

        <!-- Pitcher Handle -->
        <path d="M 170,70 C 230,90 230,220 155,240" fill="none" stroke="#64748b" stroke-width="14" stroke-linecap="round" />
        <path d="M 170,70 C 230,90 230,220 155,240" fill="none" stroke="#e2e8f0" stroke-width="6" stroke-linecap="round" />

        <!-- Outer Metallic Pitcher Shell -->
        <path d="M 40,260 L 160,260 L 175,80 L 195,50 L 170,50 L 30,50 L 40,260 Z" fill="url(#metalGrad)" stroke="#334155" stroke-width="2" />

        <!-- Steamed Milk Fill Layer -->
        <g clip-path="url(#pitcherClip)">
          ${t>0?`
            <rect x="0" y="${260-210*(t/100)}" width="220" height="${210*(t/100)}" fill="url(#steamedMilkGrad)" opacity="0.9" />
          `:""}
        </g>

        <!-- Pitcher Etched Lines -->
        <!-- MAX Line (Y = 65) -->
        <line x1="33" y1="65" x2="173" y2="65" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 2" class="line-marker ${e==="max_line"?"active-target":""}" data-line="max_line" />
        <text x="5" y="68" class="line-text red-text">MAX</text>

        <!-- Venti Line (Y = 100) -->
        <line x1="34" y1="100" x2="173" y2="100" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${e==="venti"?"active-target":""}" data-line="venti" />
        <text x="5" y="104" class="line-text">VENTI</text>

        <!-- Grande Line (Y = 140) -->
        <line x1="35" y1="140" x2="170" y2="140" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${e==="grande"?"active-target":""}" data-line="grande" />
        <text x="5" y="144" class="line-text">GRANDE</text>

        <!-- Tall Line (Y = 180) -->
        <line x1="37" y1="180" x2="167" y2="180" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${e==="tall"?"active-target":""}" data-line="tall" />
        <text x="5" y="184" class="line-text">TALL</text>

        <!-- Short Line (Y = 220) -->
        <line x1="39" y1="220" x2="164" y2="220" stroke="#f8fafc" stroke-width="2.5" class="line-marker ${e==="short"?"active-target":""}" data-line="short" />
        <text x="5" y="224" class="line-text">SHORT</text>
      </svg>
    </div>
  `}function re(t=0,e=null){return`
    <div class="vessel-container hot-cup-container">
      <div class="vessel-label">HOT CUP</div>
      <svg class="vessel-svg hot-cup-svg" viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="hotMilkGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#e2e8f0" />
          </linearGradient>
          <clipPath id="hotCupClip">
            <polygon points="40,280 160,280 175,40 25,40" />
          </clipPath>
        </defs>

        <!-- Paper Cup Body -->
        <polygon points="40,280 160,280 175,40 25,40" fill="#ffffff" stroke="var(--vessel-stroke)" stroke-width="2" />
        <ellipse cx="100" cy="40" rx="75" ry="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" />

        <!-- Liquid Fill Layer -->
        <g clip-path="url(#hotCupClip)">
          ${t>0?`
            <rect x="0" y="${280-240*(t/100)}" width="200" height="${240*(t/100)}" fill="url(#hotMilkGrad)" opacity="0.95" />
          `:""}
        </g>

        <!-- Starbucks Siren Logo -->
        <g transform="translate(73, 132)">
          ${D(54)}
        </g>

        <!-- 12mm Rim Line Mark (Y = 70) -->
        <line x1="28" y1="70" x2="172" y2="70" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4 2" class="line-marker ${e==="12mm_rim"?"active-target":""}" data-line="12mm_rim" />
        <text x="178" y="74" class="line-text amber-text">12mm Rim</text>

        <!-- Half Cup Line Mark (Y = 160) -->
        <line x1="33" y1="160" x2="167" y2="160" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3 2" class="line-marker ${e==="half_cup"?"active-target":""}" data-line="half_cup" />
        <text x="178" y="164" class="line-text blue-text">Half Cup</text>
      </svg>
    </div>
  `}function ne(t,e){const{recipe:i,size:a,milk:o,shotsModifier:h,syrupModifier:p,requestedSyrupName:s}=t,r=i.temp==="hot",n=i.shots[a]+(h||0),c=i.pumps[a]+(p||0),f=s||i.syrupName,u=i.code==="ADL"?"NF":i.code==="CDE"?"CO":o.code,d=[],S=[],b=i.pourSteps;let _=0;for(let C=0;C<b.length;C++){const m=b[C],l=e[_];if(!l){d.push(`Missing step ${C+1}: Expected ${le(m,t)}`);continue}if(l.type!==m.type){d.push(`Wrong order at step ${_+1}: Expected '${A(m.type)}', but you performed '${A(l.type)}'`),_++;continue}switch(m.type){case"SYRUP":{l.pumps!==c&&d.push(`Syrup Pumps: Expected ${c} pumps, got ${l.pumps}`),i.code==="CM"&&l.syrupName!==f&&d.push(`Syrup Type: Ticket requested '${f}', got '${l.syrupName}'`),(i.code==="SCDE"||i.code==="CDE"||i.code==="ADL")&&l.syrupName!=="Asian Dolce Sauce"&&d.push(`Syrup Type: ${i.name} requires Asian Dolce Sauce!`),S.push(`✓ Added ${l.pumps} pumps of ${l.syrupName}`);break}case"POUR_WATER":{l.target!==m.target&&d.push(`Hot Water Line: Expected hot water to '${v(m.target)}', got '${v(l.target)}'`),S.push(`✓ Poured Hot Water to ${v(m.target)}`);break}case"SHOTS":{l.shots!==n&&d.push(`Shots Count: Expected ${n} Q-shots, got ${l.shots}`),m.placement==="top"&&l.placement!=="top"&&d.push("Shot Placement: For Macchiatos, Q-shots MUST be poured ON TOP of milk/ice!"),S.push(`✓ Added ${l.shots} Q-shots (${m.placement||"bottom"})`);break}case"ACTION":{m.action==="STIR_SPOON"&&l.action!=="STIR_SPOON"&&l.action!=="SWIRL_CUP"&&d.push(`Action Step: ${i.name} requires stirring/mixing with spoon!`),m.action==="SWIRL_CUP"&&l.action!=="SWIRL_CUP"&&d.push("Action Step: SCDE requires swirling the cup continuously to mix!"),S.push(`✓ ${l.label||"Performed Action"}`);break}case"STEAM_MILK":{l.steamTime==="no_steam"&&d.push("Steam Milk: Drink requires steamed milk, got 'No Steam'!"),m.milkCode&&l.milkCode!==m.milkCode&&d.push(`Milk Choice: ${i.name} requires Non-Fat Milk (NF)!`),l.pitcherTarget!==m.pitcherTarget&&l.pitcherTarget!==a&&d.push(`Pitcher Fill: Steaming Pitcher should be filled to ${k[a]} Line!`),i.id==="mocha_hot"&&l.foam==="foam"&&d.push("Steam Milk: Hot Mocha requires steam 1-3s (no foam)!"),S.push(`✓ Steamed ${l.milkName||l.milkCode} in Pitcher to ${k[a]} Line`);break}case"POUR_MILK":{m.milkCode&&l.milkCode!==m.milkCode?d.push(`Milk Type: ${i.name} requires ${m.milkCode==="NF"?"Non-Fat Milk (NF)":"Coconut Milk (CO)"}!`):!r&&l.milkCode!==u&&d.push(`Milk Choice: Expected ${o.name}, got ${l.milkName}`),l.target!==m.target&&d.push(`Milk Pour Line: Expected pour to '${v(m.target)}', got '${v(l.target)}'`),S.push(`✓ Poured milk to ${v(m.target)}`);break}case"ADD_ICE":{l.target!==m.target&&d.push(`Ice Fill Line: Expected ice to '${v(m.target)}', got '${v(l.target)}'`),S.push(`✓ Added ice to ${v(m.target)}`);break}case"POUR_FOAM":{l.foamType!==m.foamType&&d.push(`Foam Type: Expected ${M(m.foamType)}, got ${M(l.foamType)}`),l.target!==m.target&&d.push(`Foam Fill Line: Expected foam to '${v(m.target)}', got '${v(l.target)}'`),S.push(`✓ Poured ${M(m.foamType)} to ${v(m.target)}`);break}case"TOPPING":{l.topping!==m.topping&&d.push(`Topping: Expected ${I(m.topping)}, got ${I(l.topping)}`),m.pattern==="7-7-2"&&l.pattern!=="7-7-2"&&d.push("Caramel Drizzle Pattern: Must be 7 vertical, 7 horizontal, 2 rounds (7-7-2)!"),m.pattern==="3-4_shakes"&&l.pattern!=="3-4_shakes"&&d.push("Topping Powder: Must be 3-4 shakes!"),S.push(`✓ Applied topping: ${I(m.topping)}`);break}case"LID":{l.lid!==m.lid&&d.push(`Lid Selection: Expected ${m.lid==="dome_cap"?"Dome Cap":"Flat Lid"}, got ${l.lid}`),S.push(`✓ Capped with ${m.lid}`);break}}_++}return e.length>b.length&&d.push(`Extra Steps: You performed ${e.length} steps, but recipe only needs ${b.length} steps.`),{isSuccess:d.length===0,errors:d,stepLog:S}}function A(t){return{SYRUP:"Add Syrup/Sauce",POUR_WATER:"Pour Hot Water",SHOTS:"Queue Q-Shots",ACTION:"Mix / Stir / Swirl",STEAM_MILK:"Steam Milk in Pitcher",POUR_MILK:"Pour Milk to Line",ADD_ICE:"Add Ice to Line",POUR_FOAM:"Pour Cold Foam",TOPPING:"Add Topping",LID:"Put Lid on Cup"}[t]||t}function le(t,e){return t.type==="SYRUP"?`Add ${e.recipe.syrupName} (${e.recipe.pumps[e.size]} pumps)`:t.type==="POUR_WATER"?`Pour Hot Water to ${v(t.target)}`:t.type==="SHOTS"?`Queue ${e.recipe.shots[e.size]} Q-Shots`:t.type==="POUR_MILK"?`Pour Milk to ${v(t.target)}`:t.type==="ADD_ICE"?`Add Ice to ${v(t.target)}`:t.type==="POUR_FOAM"?`Pour Foam to ${v(t.target)}`:A(t.type)}function v(t){return{top_line:"Top Line",middle_line:"Middle Line",bottom_line:"Bottom Line",logo_top:"Top of Logo",half_cup:"Half Cup","6mm_rim":"6mm from Rim","12mm_rim":"12mm from Rim",size_line:"Pitcher Size Line"}[t]||t}function M(t){return{scde_foam:"SCDE Foam",coconut_foam:"Coconut Foam"}[t]||t}function I(t){return{whip_cream:"Whipping Cream",caramel_drizzle:"Caramel Sauce (7-7-2)",cinnamon_powder:"Cinnamon Powder (3-4 shakes)",coffee_powder:"Coffee Powder (3-4 shakes)"}[t]||t}class ce{constructor(e,i){this.container=e,this.onNextDrill=i,this.currentOrder=null,this.userSteps=[],this.selectedMilk=g[0],this.selectedSyrupName="Asian Dolce Sauce",this.shotPlacement="bottom",this.boundKeyHandler=this.handleKeyPress.bind(this)}startOrder(e=null){this.currentOrder=e||se(),this.userSteps=[],this.selectedMilk=g[0],this.selectedSyrupName=this.currentOrder.recipe.syrupName||"Asian Dolce Sauce",this.shotPlacement="bottom",this.render(),this.attachEventListeners()}render(){if(!this.currentOrder)return;const{recipe:e}=this.currentOrder,i=e.temp==="hot";let a=0,o=0,h=0,p=null;for(const s of this.userSteps)s.type==="POUR_WATER"&&(a=50,p=s.target),s.type==="STEAM_MILK"&&s.steamTime!=="no_steam"&&(h=85),s.type==="POUR_MILK"&&(a=s.target==="top_line"?78:s.target==="6mm_below_top_line"?72:s.target==="12mm_rim"?88:s.target==="logo_top"?64:55,p=s.target),s.type==="ADD_ICE"&&(o=s.target==="6mm_rim"?95:s.target==="12mm_rim"?88:68,p=s.target),s.type==="POUR_FOAM"&&(o=95,p=s.target);this.container.innerHTML=`
      <div class="bar-station-layout">
        <!-- Left Panel: Ticket Sticker & Hotkeys -->
        <div class="station-side ticket-side">
          <div class="side-header">
            <span class="side-title font-mono">1. TICKET STICKER</span>
            <button id="refreshTicketBtn" class="btn btn-secondary btn-sm" title="Refresh order ticket">🔄 Refresh</button>
          </div>
          ${ie(this.currentOrder)}
          
          <div class="hotkey-tip card-glass mt-3">
            <div class="tip-title">⚡ INSTANT CHIPS & HOTKEYS:</div>
            <div class="hotkey-grid">
              <span><b>1-5</b> Pumps/Shots</span>
              <span><b>M</b> Select Milk</span>
              <span><b>P</b> Pour Milk</span>
              <span><b>I</b> Add Ice</span>
              <span><b>Q</b> Pull Shots</span>
              <span><b>T</b> Stir/Swirl</span>
              <span><b>D</b> Topping/Foam</span>
              <span><b>L</b> Put Lid</span>
              <span><b>Enter</b> Submit</span>
            </div>
          </div>
        </div>

        <!-- Center Panel: Vessel Visualizer & Step History -->
        <div class="station-center vessel-side">
          <div class="side-title font-mono">2. CUP ASSEMBLY CANVAS</div>
          <div class="vessels-stage">
            ${i?`
              ${oe(h,p)}
              ${re(a,p)}
            `:`
              ${ae(a,o,p)}
            `}
          </div>

          <!-- Interactive Step Sequence Editor -->
          <div class="step-sequence-box card-glass">
            <div class="sequence-header">
              <span>POURING SEQUENCE STEPS (${this.userSteps.length})</span>
              <button id="resetStepsBtn" class="btn btn-sm btn-danger">Clear All [Backspace]</button>
            </div>
            <ul class="sequence-list">
              ${this.userSteps.length===0?`
                <li class="empty-step">No steps taken yet. Tap action chips on the right in exact pour sequence!</li>
              `:`
                ${this.userSteps.map((s,r)=>`
                  <li class="step-item" data-idx="${r}">
                    <span class="step-num">${r+1}.</span>
                    <span class="step-desc">${de(s)}</span>
                    <div class="step-controls">
                      <button class="step-btn move-up-btn" data-idx="${r}" title="Move Up" ${r===0?"disabled":""}>↑</button>
                      <button class="step-btn move-down-btn" data-idx="${r}" title="Move Down" ${r===this.userSteps.length-1?"disabled":""}>↓</button>
                      <button class="step-btn delete-step-btn" data-idx="${r}" title="Delete Step">✕</button>
                    </div>
                  </li>
                `).join("")}
              `}
            </ul>
          </div>
        </div>

        <!-- Right Panel: Always-Visible 1-Click Action Chips -->
        <div class="station-side control-side">
          <div class="side-title font-mono">3. BAR ACTIONS (ALWAYS VISIBLE)</div>

          <div class="controls-deck card-glass">
            <!-- Milk Selector Chips -->
            <div class="control-group">
              <label>Select Milk Type [M]:</label>
              <div class="btn-group">
                ${g.map(s=>`
                  <button class="btn btn-sm milk-btn ${this.selectedMilk.id===s.id?"active":""}" data-milk="${s.id}">
                    ${s.code}
                  </button>
                `).join("")}
              </div>
            </div>

            <!-- Action Chips Grid -->
            <div class="action-buttons-grid">
              <!-- Syrup Action Chips -->
              <div class="action-card">
                <div class="action-title">1-TAP PUMP SYRUP / SAUCE</div>
                <div class="chip-row mb-1">
                  ${V.map(s=>`
                    <button class="chip-btn ${this.selectedSyrupName===s.id?"active":""}" data-syrup="${s.id}">${s.label}</button>
                  `).join("")}
                </div>
                <div class="chip-row">
                  <span class="chip-label">Pumps:</span>
                  ${[1,2,3,4,5].map(s=>`
                    <button class="chip-btn pump-chip" data-pumps="${s}">+${s}</button>
                  `).join("")}
                </div>
              </div>

              <!-- Hot Water Chip -->
              <div class="action-card">
                <div class="action-title">POUR HOT WATER</div>
                <div class="chip-row">
                  <button id="hotWaterHalfChip" class="chip-btn flex-1">Hot Water to Half Cup</button>
                </div>
              </div>

              <!-- Shots Action Chips -->
              <div class="action-card">
                <div class="action-title">1-TAP QUEUE Q-SHOTS [Q]</div>
                <div class="chip-row mb-1">
                  <span class="chip-label">Placement:</span>
                  <button class="chip-btn ${this.shotPlacement==="bottom"?"active":""}" data-placement="bottom">Bottom</button>
                  <button class="chip-btn ${this.shotPlacement==="top"?"active":""}" data-placement="top">ON TOP</button>
                </div>
                <div class="chip-row">
                  ${[1,2,3,4].map(s=>`
                    <button class="chip-btn shot-chip flex-1" data-shots="${s}">${s} Shot${s>1?"s":""}</button>
                  `).join("")}
                </div>
              </div>

              <!-- Stir & Swirl Action Chips -->
              <div class="action-card">
                <div class="action-title">MIX / STIR / SWIRL [T]</div>
                <div class="chip-row">
                  <button id="stirSpoonChip" class="chip-btn flex-1">Stir Spoon</button>
                  <button id="swirlCupChip" class="chip-btn flex-1">Swirl Cup</button>
                </div>
              </div>

              <!-- Steam Milk Chips (ALWAYS VISIBLE) -->
              <div class="action-card">
                <div class="action-title">STEAM MILK [S] (ALWAYS VISIBLE)</div>
                <div class="chip-row">
                  <button class="chip-btn steam-chip flex-1" data-foam="no_steam" data-time="no_steam">No Steam (Cold)</button>
                  <button class="chip-btn steam-chip flex-1" data-foam="no_foam" data-time="1-3s">1-3s (No Foam)</button>
                  <button class="chip-btn steam-chip flex-1" data-foam="standard" data-time="1-3s">1-3s (Standard)</button>
                </div>
              </div>

              <!-- Pour Milk Chips (ALWAYS VISIBLE) -->
              <div class="action-card">
                <div class="action-title">POUR MILK TO LINE [P] (ALWAYS VISIBLE)</div>
                <div class="chip-row">
                  ${Y.map(s=>`
                    <button class="chip-btn pour-milk-chip" data-target="${s.id}">${s.label}</button>
                  `).join("")}
                </div>
              </div>

              <!-- Add Ice Chips (ALWAYS VISIBLE) -->
              <div class="action-card">
                <div class="action-title">ADD ICE TO LINE [I] (ALWAYS VISIBLE)</div>
                <div class="chip-row">
                  ${W.map(s=>`
                    <button class="chip-btn ice-chip flex-1" data-target="${s.id}">${s.label}</button>
                  `).join("")}
                </div>
              </div>

              <!-- Cold Foam Chips -->
              <div class="action-card">
                <div class="action-title">POUR COLD FOAM</div>
                <div class="chip-row">
                  ${j.map(s=>`
                    <button class="chip-btn foam-chip flex-1" data-foam="${s.foamType}">${s.label}</button>
                  `).join("")}
                </div>
              </div>

              <!-- Topping Action Chips -->
              <div class="action-card">
                <div class="action-title">ADD TOPPING [D]</div>
                <div class="chip-row mb-1">
                  ${N.slice(0,2).map(s=>`
                    <button class="chip-btn topping-chip flex-1" data-topping="${s.topping}" data-pattern="${s.pattern}">${s.label}</button>
                  `).join("")}
                </div>
                <div class="chip-row">
                  ${N.slice(2).map(s=>`
                    <button class="chip-btn topping-chip flex-1" data-topping="${s.topping}" data-pattern="${s.pattern}">${s.label}</button>
                  `).join("")}
                </div>
              </div>

              <!-- Lid Selection Chips -->
              <div class="action-card">
                <div class="action-title">PUT LID [L]</div>
                <div class="chip-row">
                  <button class="chip-btn lid-chip flex-1" data-lid="flat_lid">Flat Lid</button>
                  <button class="chip-btn lid-chip flex-1" data-lid="dome_cap">Dome Cap</button>
                </div>
              </div>
            </div>

            <!-- Submit Final Cup Button -->
            <button id="submitCupBtn" class="btn btn-accent btn-lg full-width mt-3">
              FINISH & CONNECT [ENTER]
            </button>
          </div>
        </div>
      </div>

      <!-- Result Modal Overlay -->
      <div id="simResultModal" class="modal-overlay hidden">
        <div class="modal-content card-glass">
          <div id="modalBody"></div>
        </div>
      </div>
    `}attachEventListeners(){window.removeEventListener("keydown",this.boundKeyHandler),window.addEventListener("keydown",this.boundKeyHandler);const e=this.container.querySelector("#refreshTicketBtn");e&&e.addEventListener("click",()=>{this.onNextDrill&&this.onNextDrill()}),this.container.querySelectorAll(".milk-btn").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.milk;this.selectedMilk=g.find(c=>c.id===n),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll("[data-syrup]").forEach(s=>{s.addEventListener("click",r=>{this.selectedSyrupName=r.currentTarget.dataset.syrup,this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".pump-chip").forEach(s=>{s.addEventListener("click",r=>{const n=parseInt(r.currentTarget.dataset.pumps,10);this.userSteps.push({type:"SYRUP",syrupName:this.selectedSyrupName,pumps:n}),this.render(),this.attachEventListeners()})});const i=this.container.querySelector("#hotWaterHalfChip");i&&i.addEventListener("click",()=>{this.userSteps.push({type:"POUR_WATER",target:"half_cup",label:"Poured Hot Water to Half Cup"}),this.render(),this.attachEventListeners()}),this.container.querySelectorAll("[data-placement]").forEach(s=>{s.addEventListener("click",r=>{this.shotPlacement=r.currentTarget.dataset.placement,this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".shot-chip").forEach(s=>{s.addEventListener("click",r=>{const n=parseInt(r.currentTarget.dataset.shots,10);this.userSteps.push({type:"SHOTS",shots:n,placement:this.shotPlacement}),this.render(),this.attachEventListeners()})});const a=this.container.querySelector("#stirSpoonChip"),o=this.container.querySelector("#swirlCupChip");a&&a.addEventListener("click",()=>{this.userSteps.push({type:"ACTION",action:"STIR_SPOON",label:"Stirred with Spoon"}),this.render(),this.attachEventListeners()}),o&&o.addEventListener("click",()=>{this.userSteps.push({type:"ACTION",action:"SWIRL_CUP",label:"Swirled Cup to Mix"}),this.render(),this.attachEventListeners()}),this.container.querySelectorAll(".steam-chip").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.foam,c=r.currentTarget.dataset.time;this.userSteps.push({type:"STEAM_MILK",milkCode:this.selectedMilk.code,milkName:this.selectedMilk.name,foam:n,steamTime:c,pitcherTarget:this.currentOrder.size}),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".pour-milk-chip").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.target;this.userSteps.push({type:"POUR_MILK",milkCode:this.selectedMilk.code,milkName:this.selectedMilk.name,target:n}),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".ice-chip").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.target;this.userSteps.push({type:"ADD_ICE",target:n}),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".foam-chip").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.foam;this.userSteps.push({type:"POUR_FOAM",foamType:n,target:"6mm_rim"}),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".topping-chip").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.topping,c=r.currentTarget.dataset.pattern;this.userSteps.push({type:"TOPPING",topping:n,pattern:c}),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".lid-chip").forEach(s=>{s.addEventListener("click",r=>{const n=r.currentTarget.dataset.lid;this.userSteps.push({type:"LID",lid:n}),this.render(),this.attachEventListeners()})}),this.container.querySelectorAll(".move-up-btn").forEach(s=>{s.addEventListener("click",r=>{const n=parseInt(r.currentTarget.dataset.idx,10);if(n>0){const c=this.userSteps[n];this.userSteps[n]=this.userSteps[n-1],this.userSteps[n-1]=c,this.render(),this.attachEventListeners()}})}),this.container.querySelectorAll(".move-down-btn").forEach(s=>{s.addEventListener("click",r=>{const n=parseInt(r.currentTarget.dataset.idx,10);if(n<this.userSteps.length-1){const c=this.userSteps[n];this.userSteps[n]=this.userSteps[n+1],this.userSteps[n+1]=c,this.render(),this.attachEventListeners()}})}),this.container.querySelectorAll(".delete-step-btn").forEach(s=>{s.addEventListener("click",r=>{const n=parseInt(r.currentTarget.dataset.idx,10);this.userSteps.splice(n,1),this.render(),this.attachEventListeners()})});const h=this.container.querySelector("#resetStepsBtn");h&&h.addEventListener("click",()=>{this.userSteps=[],this.render(),this.attachEventListeners()});const p=this.container.querySelector("#submitCupBtn");p&&p.addEventListener("click",()=>{this.validateAndShowResult()})}handleKeyPress(e){e.key==="Backspace"?(this.userSteps=[],this.render(),this.attachEventListeners()):e.key==="Enter"&&this.validateAndShowResult()}validateAndShowResult(){window.removeEventListener("keydown",this.boundKeyHandler);const e=ne(this.currentOrder,this.userSteps),i=e.isSuccess?5:0;U(this.currentOrder.recipe.id,this.currentOrder.size,i),H(`${this.currentOrder.recipe.id}:${this.currentOrder.size}`,e.isSuccess,{mode:"mode2",errors:e.errors});const a=this.container.querySelector("#simResultModal"),o=this.container.querySelector("#modalBody");a.classList.remove("hidden"),e.isSuccess?o.innerHTML=`
        <div class="result-icon success-icon">✓</div>
        <h2>PERFECT CUP FULFILLMENT!</h2>
        <p class="mt-2">Drink ${this.currentOrder.recipe.name} (${this.currentOrder.size.toUpperCase()}) prepared in exact pour sequence!</p>
        <div class="log-summary card-glass mt-3">
          ${e.stepLog.map(p=>`<div>${p}</div>`).join("")}
        </div>
        <button id="modalNextBtn" class="btn btn-accent btn-lg mt-4 full-width">Next Customer Ticket [Enter] →</button>
      `:o.innerHTML=`
        <div class="result-icon error-icon">✗</div>
        <h2>BAR DRINK ERROR!</h2>
        <div class="error-summary card-glass mt-3">
          <ul class="error-list">
            ${e.errors.map(p=>`<li>${p}</li>`).join("")}
          </ul>
        </div>
        <button id="modalNextBtn" class="btn btn-accent btn-lg mt-4 full-width">Try Next Ticket →</button>
      `;const h=o.querySelector("#modalNextBtn");h.focus(),h.addEventListener("click",()=>{a.classList.add("hidden"),this.onNextDrill&&this.onNextDrill()})}destroy(){window.removeEventListener("keydown",this.boundKeyHandler)}}function de(t){return t.type==="SYRUP"?`Add ${t.pumps} pumps ${t.syrupName}`:t.type==="POUR_WATER"?"Pour Hot Water to Half Cup":t.type==="SHOTS"?`Pull ${t.shots} Q-shots (${t.placement||"bottom"})`:t.type==="ACTION"?t.label||"Perform action":t.type==="STEAM_MILK"?t.steamTime==="no_steam"?"No Steam (Cold)":`Steam ${t.milkName} (${t.foam})`:t.type==="POUR_MILK"?`Pour ${t.milkName} to ${z(t.target)}`:t.type==="ADD_ICE"?`Add ice to ${z(t.target)}`:t.type==="POUR_FOAM"?`Pour ${t.foamType==="scde_foam"?"SCDE Foam":"Coconut Foam"} to 6mm`:t.type==="TOPPING"?`Apply ${pe(t.topping)}`:t.type==="LID"?`Put on ${t.lid==="dome_cap"?"Dome Cap":"Flat Lid"}`:t.type}function z(t){return{top_line:"Top Line","6mm_below_top_line":"6mm Below Top Line",middle_line:"Middle Line",bottom_line:"Bottom Line",logo_top:"Top of Logo",half_cup:"Half Cup","6mm_rim":"6mm Rim","12mm_rim":"12mm Rim"}[t]||t}function pe(t){return{whip_cream:"Whip Cream",caramel_drizzle:"Caramel 7-7-2",cinnamon_powder:"Cinnamon (3-4 Shakes)",coffee_powder:"Coffee Powder (3-4 Shakes)"}[t]||t}function me(){const t=P(),e=E(),i=t.totalDrills||0,a=t.correctDrills||0,o=i>0?Math.round(a/i*100):0,h=t.streak||0,p=[{familyName:"Mocha (M)",recipes:y.filter(s=>s.code==="M")},{familyName:"Caramel Macchiato (CM)",recipes:y.filter(s=>s.code==="CM")},{familyName:"Asian Dolce Latte (ADL)",recipes:y.filter(s=>s.code==="ADL")},{familyName:"Salted Caramel Cold Foam Dolce Espresso (SCDE)",recipes:y.filter(s=>s.code==="SCDE")},{familyName:"Coconut Dolce Espresso (CDE)",recipes:y.filter(s=>s.code==="CDE")}];return`
    <div class="dashboard-container card-glass">
      <h2 class="dash-title">BARISTA SRS MASTERY DASHBOARD</h2>

      <div class="stats-cards-grid">
        <div class="stat-card">
          <div class="stat-value">${i}</div>
          <div class="stat-label">Total Drills Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value ${o>=80?"text-green":"text-amber"}">${o}%</div>
          <div class="stat-label">Overall Accuracy Rate</div>
        </div>
        <div class="stat-card">
          <div class="stat-value text-blue">${h}</div>
          <div class="stat-label">Current Streak 🔥</div>
        </div>
      </div>

      <!-- Hierarchical Family Cards -->
      <div class="dash-section mt-6">
        <h3>HIERARCHICAL DRINK FAMILY MASTERY</h3>
        <p class="dash-subtitle">Drinks are grouped into families. Hot and Iced variants share parent confidence boosts. Expand any drink to view size-level metrics.</p>

        <div class="families-list mt-3">
          ${p.map(s=>`
            <div class="family-card card-glass mb-4">
              <div class="family-header">
                <span class="family-title">${s.familyName}</span>
                <span class="family-badge">${s.recipes.length} Variant${s.recipes.length>1?"s":""}</span>
              </div>

              <div class="versions-grid ${s.recipes.length>1?"two-cols":"one-col"}">
                ${s.recipes.map(r=>{const n=e[r.id]||{easeFactor:2.5,errorCount:0,drillsSinceLastSeen:0,starvationLimit:8,sizes:{}};r.temp;const c=n.easeFactor||2.5,f=n.errorCount||0,u=n.drillsSinceLastSeen||0,d=n.starvationLimit||8,S=c>=2.8?"MASTERED":c>=2?"PRACTICING":"NEEDS WORK",b=S==="MASTERED"?"badge-green":S==="PRACTICING"?"badge-blue":"badge-red";return`
                    <div class="version-card">
                      <div class="version-header">
                        <div class="version-title-row">
                          <span class="quiz-badge ${r.temp}">${r.temp.toUpperCase()}</span>
                          <strong class="recipe-name">${r.name}</strong>
                        </div>
                        <span class="badge ${b}">${S}</span>
                      </div>

                      <div class="parent-metrics-grid">
                        <div class="metric-box">
                          <span class="m-label">Parent Ease</span>
                          <span class="m-val">${c.toFixed(2)}</span>
                        </div>
                        <div class="metric-box">
                          <span class="m-label">Total Errors</span>
                          <span class="m-val ${f>0?"text-amber":""}">${f}</span>
                        </div>
                        <div class="metric-box">
                          <span class="m-label">Last Seen</span>
                          <span class="m-val">${u} / ${d} drills</span>
                        </div>
                      </div>

                      <!-- Expand/Collapse Sizes Button -->
                      <button class="btn btn-secondary btn-sm full-width toggle-sizes-btn mt-3" data-recipe="${r.id}">
                        <span class="toggle-icon">▼</span> View Size Metrics (4 Sizes)
                      </button>

                      <!-- Collapsible Sizes Container -->
                      <div id="sizes-${r.id}" class="size-details-box hidden mt-2">
                        <table class="size-subtable">
                          <thead>
                            <tr>
                              <th>Size</th>
                              <th>Ease</th>
                              <th>Reps</th>
                              <th>Errors</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${T.map(_=>{const C=n.sizes&&n.sizes[_]||{easeFactor:2.5,repetitions:0,errorCount:0},m=C.easeFactor||2.5,l=C.repetitions||0,K=C.errorCount||0,$=l>=4?"SOLID":l>=1?"LEARNING":"NEW",G=$==="SOLID"?"badge-green":$==="LEARNING"?"badge-blue":"badge-red";return`
                                <tr>
                                  <td><strong>${k[_]}</strong></td>
                                  <td>${m.toFixed(2)}</td>
                                  <td>${l}</td>
                                  <td>${K}</td>
                                  <td><span class="badge ${G}">${$}</span></td>
                                </tr>
                              `}).join("")}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="dash-actions mt-6">
        <button id="resetDataBtn" class="btn btn-danger btn-sm">Reset All Progress Data</button>
      </div>
    </div>
  `}function ue(t,e){t.querySelectorAll(".toggle-sizes-btn").forEach(a=>{a.addEventListener("click",o=>{const h=o.currentTarget.dataset.recipe,p=t.querySelector(`#sizes-${h}`),s=o.currentTarget.querySelector(".toggle-icon");p.classList.contains("hidden")?(p.classList.remove("hidden"),s&&(s.textContent="▲")):(p.classList.add("hidden"),s&&(s.textContent="▼"))})});const i=t.querySelector("#resetDataBtn");i&&i.addEventListener("click",()=>{confirm("Are you sure you want to reset all barista drill progress data?")&&(J(),e())})}class he{constructor(){this.mainEl=document.getElementById("mainContainer"),this.navMode1=document.getElementById("navMode1"),this.navMode2=document.getElementById("navMode2"),this.navDashboard=document.getElementById("navDashboard"),this.themeToggleBtn=document.getElementById("themeToggleBtn"),this.brandLogoEl=document.getElementById("brandLogo"),this.syncCodeInput=document.getElementById("syncCodeInput"),this.syncNowBtn=document.getElementById("syncNowBtn"),this.currentView="mode1",this.currentTheme=localStorage.getItem("sbux_theme")||"light",this.mode1Component=null,this.mode2Component=null}async init(){this.applyTheme(this.currentTheme),this.renderHeaderLogo(),this.bindNavigation(),this.bindThemeToggle(),this.bindCloudSync();const e=w();e&&(this.syncCodeInput.value=e,await R()),this.switchView("mode1")}renderHeaderLogo(){this.brandLogoEl&&(this.brandLogoEl.innerHTML=`
        ${D(32)}
        <span>BARISTA RECIPE TRAINER</span>
      `)}applyTheme(e){this.currentTheme=e,document.documentElement.setAttribute("data-theme",e),localStorage.setItem("sbux_theme",e);const i=document.getElementById("themeIcon"),a=document.getElementById("themeText");i&&a&&(i.textContent=e==="light"?"☀️":"🌙",a.textContent=e==="light"?"Light":"Dark")}bindThemeToggle(){this.themeToggleBtn&&this.themeToggleBtn.addEventListener("click",()=>{const e=this.currentTheme==="light"?"dark":"light";this.applyTheme(e)})}bindCloudSync(){this.syncCodeInput&&this.syncNowBtn&&this.syncNowBtn.addEventListener("click",async()=>{const e=this.syncCodeInput.value;if(!e){alert("Please enter a Sync Code (e.g. MILES) to sync across devices!");return}const i=Q(e);this.syncCodeInput.value=i,this.syncNowBtn.textContent="⏳ Syncing...",(await R()).success?alert(`Cloud Progress Synced successfully! Sync Code: ${i}`):(await x(),alert(`Created new Cloud Sync record for code: ${i}`)),this.syncNowBtn.textContent="☁️ Synced",setTimeout(()=>{this.syncNowBtn.textContent="☁️ Sync"},3e3),this.switchView(this.currentView)})}bindNavigation(){this.navMode1.addEventListener("click",()=>this.switchView("mode1")),this.navMode2.addEventListener("click",()=>this.switchView("mode2")),this.navDashboard.addEventListener("click",()=>this.switchView("dashboard"))}switchView(e){if(this.currentView=e,this.navMode1.classList.toggle("active",e==="mode1"),this.navMode2.classList.toggle("active",e==="mode2"),this.navDashboard.classList.toggle("active",e==="dashboard"),this.mode2Component&&(this.mode2Component.destroy(),this.mode2Component=null),this.mainEl.innerHTML="",e==="mode1"){this.mode1Component=new ee(this.mainEl,()=>{const a=O();this.mode1Component.startNewDrill(a)});const i=O();this.mode1Component.startNewDrill(i)}else e==="mode2"?(this.mode2Component=new ce(this.mainEl,()=>{this.mode2Component.startOrder()}),this.mode2Component.startOrder()):e==="dashboard"&&(this.mainEl.innerHTML=me(),ue(this.mainEl,()=>this.switchView("dashboard")))}}document.addEventListener("DOMContentLoaded",()=>{new he().init()});
