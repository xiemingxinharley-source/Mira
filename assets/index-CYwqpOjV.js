(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[`en`,`zh-Hans`,`zh-Hant`],t=(t,n)=>{let r=n.split(`|`);return r[e.indexOf(t)]||r[0]},n=[[`Salmon & Quinoa Bowl|三文鱼藜麦碗|三文魚藜麥碗`,78,`Lunch`,`salmon`,`Salmon, quinoa, avocado, mixed greens|三文鱼、藜麦、牛油果、杂菜|三文魚、藜麥、牛油果、雜菜`,`Fish|鱼类|魚類`,31,460,0],[`Steamed Chicken & Brown Rice|蒸鸡糙米饭|蒸雞糙米飯`,68,`Lunch`,`chicken`,`Chicken, brown rice, broccoli, carrot|鸡肉、糙米、西兰花、胡萝卜|雞肉、糙米、西蘭花、紅蘿蔔`,`Soy|大豆|大豆`,40,425,2],[`Blueberry Yogurt|蓝莓酸奶|藍莓乳酪`,36,`Snacks`,`yogurt`,`Plain yogurt, blueberries, oats|原味酸奶、蓝莓、燕麦|原味乳酪、藍莓、燕麥`,`Milk, oats|乳制品、燕麦|乳製品、燕麥`,20,210,1],[`Tofu & Vegetable Rice Bowl|豆腐蔬菜饭|豆腐蔬菜飯`,62,`Dinner`,`tofu`,`Tofu, brown rice, cabbage, mushrooms|豆腐、糙米、卷心菜、香菇|豆腐、糙米、椰菜、冬菇`,`Soy|大豆|大豆`,43,390,2],[`Avocado & Egg Salad|牛油果鸡蛋沙拉|牛油果雞蛋沙律`,55,`Breakfast`,`egg`,`Avocado, egg, lettuce, tomato|牛油果、鸡蛋、生菜、番茄|牛油果、雞蛋、生菜、番茄`,`Egg|鸡蛋|雞蛋`,16,325,3],[`Mushroom & Chicken Bowl|香菇鸡肉碗|冬菇雞肉碗`,72,`Dinner`,`mushroom`,`Chicken, mushrooms, brown rice, greens|鸡肉、香菇、糙米、青菜|雞肉、冬菇、糙米、青菜`,`Soy|大豆|大豆`,37,430,2],[`Grilled Fish & Greens|烤鱼与青菜|烤魚與青菜`,82,`Dinner`,`fish`,`Fish, green beans, brown rice|鱼肉、四季豆、糙米|魚肉、四季豆、糙米`,`Fish|鱼类|魚類`,29,420,0],[`Mixed Grain Chicken Salad|杂粮鸡肉沙拉|雜糧雞肉沙律`,69,`Lunch`,`salad`,`Chicken, barley, quinoa, rocket|鸡肉、大麦、藜麦、芝麻菜|雞肉、大麥、藜麥、芝麻菜`,`Barley|大麦|大麥`,34,405,0],[`Apple Cinnamon Oats|苹果肉桂燕麦|蘋果肉桂燕麥`,42,`Breakfast`,`oats`,`Apple, cinnamon, oats, milk|苹果、肉桂、燕麦、牛奶|蘋果、肉桂、燕麥、牛奶`,`Milk, oats|乳制品、燕麦|乳製品、燕麥`,35,280,1],[`Edamame & Sesame|芝麻毛豆|芝麻毛豆`,29,`Snacks`,`edamame`,`Edamame, sesame, sea salt|毛豆、芝麻、海盐|毛豆、芝麻、海鹽`,`Soy, sesame|大豆、芝麻|大豆、芝麻`,13,150,2],[`Egg & Mushroom Toast|鸡蛋香菇吐司|雞蛋冬菇多士`,48,`Breakfast`,`toast`,`Egg, mushrooms, wholegrain bread|鸡蛋、香菇、全麦面包|雞蛋、冬菇、全麥麵包`,`Egg, wheat|鸡蛋、小麦|雞蛋、小麥`,26,310,3],[`Pear & Walnut Cup|梨与核桃杯|梨與合桃杯`,34,`Snacks`,`pear`,`Pear, walnuts, plain yogurt|梨、核桃、原味酸奶|梨、合桃、原味乳酪`,`Tree nuts, milk|坚果、乳制品|堅果、乳製品`,22,190,1]],r=[`Happy|开心|開心`,`Calm|平静|平靜`,`Tired|疲倦|疲倦`,`Anxious|焦虑|焦慮`,`Sad|难过|難過`],i={All:`All|全部|全部`,Breakfast:`Breakfast|早餐|早餐`,Lunch:`Lunch|午餐|午餐`,Dinner:`Dinner|晚餐|晚餐`,Snacks:`Snacks|小食|小食`},a=[`Confirmed|已确认|已確認`,`Preparing|准备中|準備中`,`On the way|配送中|配送中`,`Delivered|已送达|已送達`],o=[`Meal reminder|用餐提醒|用餐提醒`,`Mood check-in|心情签到|心情簽到`,`Patch replacement|贴片更换|貼片更換`,`Appointment reminder|预约提醒|預約提醒`,`Health record reminder|健康记录提醒|健康記錄提醒`],s=[`Avocado|牛油果|牛油果`,`Blueberry|蓝莓|藍莓`,`Carrot|胡萝卜|紅蘿蔔`,`Egg|鸡蛋|雞蛋`],c={normal:[`In range|平稳|平穩`,5.4,`check`,`normal`],high:[`High|偏高|偏高`,8.4,`arrow-up`,`high`],low:[`Low|偏低|偏低`,3.3,`arrow-down`,`low`],meal:[`After meal|餐后|餐後`,6.8,`utensils`,`normal`]},l=(e=Date.now())=>new Date(e+288e5).toISOString().slice(0,10);function u(){let e=Date.now(),t=new Date(l(e)+`T09:42:00+08:00`).getTime(),n=Math.min(e,t);return{lang:`en`,name:`Irene Lau`,age:35,occupation:`Chinese Teacher`,week:26,onboarded:!1,dueDate:l(e+84672e5),active:!0,patch:`MIRA-026`,activated:e-144e5,patchEvents:[{type:`Activated|已激活|已啟用`,time:e-144e5,patch:`MIRA-026`}],records:[...[22,18,14,9,6,4,2,1].map((e,t)=>({value:[4.8,5.6,5.1,5.8,5.3,6,5.6,5.2][t],time:n-e*864e5,scenario:`normal`,context:`before`})),...[4.8,5.25,5.12,5.7,5.6,5.95,5.48,5.4].map((e,t,r)=>({value:e,time:n-(r.length-1-t)*27e5,scenario:`normal`,context:t===4?`after`:`before`}))],notifications:[],cart:{},favorites:[],orders:[],logs:[],done:{},reminders:{},appointments:[{id:`demo`,date:l(e+6048e5),time:`10:30`,specialty:`Antenatal follow-up|产检复诊|產檢覆診`}],recycle:[],messages:[]}}var ee={house:`
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,activity:`
<svg
  class="lucide lucide-activity"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
</svg>
`,utensils:`
<svg
  class="lucide lucide-utensils"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
  <path d="M7 2v20" />
  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
</svg>
`,care:`
<svg
  class="lucide lucide-heart-handshake"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
</svg>
`,user:`
<svg
  class="lucide lucide-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />
</svg>
`,bell:`
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,right:`
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,left:`
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,heart:`
<svg
  class="lucide lucide-heart"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
</svg>
`,check:`
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,clock:`
<svg
  class="lucide lucide-clock-3"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 6v6h4" />
</svg>
`,bluetooth:`
<svg
  class="lucide lucide-bluetooth"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 7 10 10-5 5V2l5 5L7 17" />
</svg>
`,battery:`
<svg
  class="lucide lucide-battery-full"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 10v4" />
  <path d="M14 10v4" />
  <path d="M22 14v-4" />
  <path d="M6 10v4" />
  <rect x="2" y="6" width="16" height="12" rx="2" />
</svg>
`,calendar:`
<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,journal:`
<svg
  class="lucide lucide-notebook-pen"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
  <path d="M2 6h4" />
  <path d="M2 10h4" />
  <path d="M2 14h4" />
  <path d="M2 18h4" />
  <path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
</svg>
`,chart:`
<svg
  class="lucide lucide-chart-no-axes-combined"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 16v5" />
  <path d="M16 14.639V21" />
  <path d="M20 10.656V21" />
  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />
  <path d="M4 18.463V21" />
  <path d="M8 14.656V21" />
</svg>
`,smile:`
<svg
  class="lucide lucide-face-slightly-smiling"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 10V9" />
  <path d="M16.472 15a6 6 0 0 1-8.943 0" />
  <path d="M9 10V9" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,meh:`
<svg
  class="lucide lucide-face-neutral"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 10V9" />
  <path d="M8 16h8" />
  <path d="M9 10V9" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,frown:`
<svg
  class="lucide lucide-face-slightly-frowning"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 10V9" />
  <path d="M9 10V9" />
  <path d="M9 16a5 5 0 0 1 6 0" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,cloud:`
<svg
  class="lucide lucide-cloud"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />
</svg>
`,moon:`
<svg
  class="lucide lucide-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
</svg>
`,"arrow-up":`
<svg
  class="lucide lucide-arrow-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
</svg>
`,"arrow-down":`
<svg
  class="lucide lucide-arrow-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>
`,up:`
<svg
  class="lucide lucide-arrow-up-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 7h10v10" />
  <path d="M7 17 17 7" />
</svg>
`,help:`
<svg
  class="lucide lucide-circle-question-mark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
  <path d="M12 17h.01" />
</svg>
`,scan:`
<svg
  class="lucide lucide-scan-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />
</svg>
`,search:`
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,bag:`
<svg
  class="lucide lucide-shopping-bag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a4 4 0 0 1-8 0" />
  <path d="M3.103 6.034h17.794" />
  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
</svg>
`,plus:`
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,minus:`
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`,x:`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,recycle:`
<svg
  class="lucide lucide-recycle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.79 1.79 0 0 1-.004-1.784L7.196 9.5" />
  <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.78 1.78 0 0 0 0-1.775l-1.226-2.12" />
  <path d="m14 16-3 3 3 3" />
  <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
  <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.78 1.78 0 0 1 1.546.888l3.943 6.843" />
  <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
</svg>
`,settings:`
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,flask:`
<svg
  class="lucide lucide-flask-conical"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
  <path d="M6.453 15h11.094" />
  <path d="M8.5 2h7" />
</svg>
`,file:`
<svg
  class="lucide lucide-file-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <path d="M10 9H8" />
  <path d="M16 13H8" />
  <path d="M16 17H8" />
</svg>
`,lock:`
<svg
  class="lucide lucide-lock-keyhole"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
</svg>
`,sprout:`
<svg
  class="lucide lucide-sprout"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" />
  <path d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" />
  <path d="M5 21h14" />
</svg>
`,checked:`
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`,pin:`
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`,truck:`
<svg
  class="lucide lucide-truck"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
  <path d="M15 18H9" />
  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
  <circle cx="17" cy="18" r="2" />
  <circle cx="7" cy="18" r="2" />
</svg>
`,package:`
<svg
  class="lucide lucide-package"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
  <path d="M12 22V12" />
  <polyline points="3.29 7 12 12 20.71 7" />
  <path d="m7.5 4.27 9 5.15" />
</svg>
`,wind:`
<svg
  class="lucide lucide-wind"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12.8 19.6A2 2 0 1 0 14 16H2" />
  <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" />
  <path d="M9.8 4.4A2 2 0 1 1 11 8H2" />
</svg>
`,leaf:`
<svg
  class="lucide lucide-leaf"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" />
  <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" />
</svg>
`,doctor:`
<svg
  class="lucide lucide-stethoscope"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 2v2" />
  <path d="M5 2v2" />
  <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
  <path d="M8 15a6 6 0 0 0 12 0v-3" />
  <circle cx="20" cy="10" r="2" />
</svg>
`,download:`
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,trash:`
<svg
  class="lucide lucide-trash"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,down:`
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,sparkles:`
<svg
  class="lucide lucide-sparkles"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
  <path d="M20 2v4" />
  <path d="M22 4h-4" />
  <circle cx="4" cy="20" r="2" />
</svg>
`,flower:`
<svg
  class="lucide lucide-flower-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
  <circle cx="12" cy="8" r="2" />
  <path d="M12 10v12" />
  <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5" />
  <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />
</svg>
`,login:`
<svg
  class="lucide lucide-log-in"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10 17 5-5-5-5" />
  <path d="M15 12H3" />
  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
</svg>
`,alert:`
<svg
  class="lucide lucide-circle-exclamation-point"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="12" x2="12" y1="8" y2="12" />
  <line x1="12" x2="12.01" y1="16" y2="16" />
</svg>
`},d=(e,t=20)=>(ee[e]||`
<svg
  class="lucide lucide-circle-question-mark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />
  <path d="M12 17h.01" />
</svg>
`).replace(`<svg`,`<svg aria-hidden="true" style="width:`+t+`px;height:`+t+`px"`),f=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),p=e=>`./images/`+e+`.webp`,m=(e,t,n=``)=>`<a class="`+n+`" href="#/`+e+`">`+t+`</a>`,h=(e,t,n=`primary`,r=``)=>`<button type="button" class="`+n+`" data-action="`+e+`" `+r+`>`+t+`</button>`,g=(e,t)=>`<span class="tag `+e+`">`+t+`</span>`,_=(e,t)=>`<span class="badge `+e+`">`+d(t)+`</span>`,v=(e,t=`leaf`)=>`<div class="empty">`+d(t,25)+`<p>`+e+`</p></div>`,y=document.querySelector(`#app`),te=`mira-demo-v1`;function ne(){try{return{...u(),...JSON.parse(localStorage.getItem(te))}}catch{return u()}}var b=ne(),x=`mira-demo-access`,re=`irene@mira.example`,ie=`mira26`;function ae(){try{return sessionStorage.getItem(x)===`entered`}catch{return!1}}var oe=ae();function S(e){oe=e;try{e?sessionStorage.setItem(x,`entered`):sessionStorage.removeItem(x)}catch{}L(e?`home`:`login`)}var C={period:`day`,category:`All`,query:``,point:-1,report:`week`,from:``,to:``,moodPeriod:`week`,onboarding:0,breathing:`idle`,patchStep:0,detected:``,quantity:1,edit:``};function w(){try{localStorage.setItem(te,JSON.stringify(b))}catch{}}var T=e=>t(b.lang,e),E=(e,t,n)=>T([e,t,n].join(`|`)),D=e=>new Intl.DateTimeFormat(b.lang,{hour:`numeric`,minute:`2-digit`,timeZone:`Asia/Hong_Kong`}).format(e),O=e=>new Intl.DateTimeFormat(b.lang,{month:`short`,day:`numeric`,timeZone:`Asia/Hong_Kong`}).format(typeof e==`string`?new Date(e+`T12:00:00+08:00`):e),k=()=>b.records.at(-1),A=e=>c[e?.scenario]||c.normal,j=()=>Math.max(0,864e5-(Date.now()-b.activated)),M=()=>b.active&&j()>0,se=()=>M()?T(`Connected|已连接|已連接`):b.active?T(`Expired|已到期|已到期`):T(`Disconnected|已断开|已中斷`),ce=()=>new Intl.NumberFormat(b.lang,{style:`unit`,unit:`hour`,unitDisplay:`narrow`}).format(Math.floor(j()/36e5))+` `+new Intl.NumberFormat(b.lang,{style:`unit`,unit:`minute`,unitDisplay:`narrow`}).format(Math.floor(j()/6e4%60)),le=()=>se()+(M()?` · `+ce()+` `+T(`left|剩余|剩餘`):``),N=e=>`HK$`+e,P=()=>Object.values(b.cart).reduce((e,t)=>e+t,0),ue=()=>b.appointments.filter(e=>e.date>=l()).sort((e,t)=>(e.date+e.time).localeCompare(t.date+t.time))[0],de=()=>f(b.name.split(` `)[0]),fe=[`smile`,`meh`,`moon`,`cloud`,`frown`],pe=[`rose`,`mint`,`lavender`,`blue`,`rose`],me={home:[`Home|首页|主頁`,`house`],monitor:[`Monitor|监测|監測`,`activity`],canteen:[`Canteen|餐厅|餐廳`,`utensils`],wellbeing:[`Wellbeing|身心|身心`,`care`],profile:[`Profile|我的|我的`,`user`]},F={login:[`Sign in to Mira|登录 Mira|登入 Mira`],patch:[`Smart Patch|智能贴片|智能貼片`,`monitor`],simulator:[`Demo Simulator|场景模拟|情境模擬`,`monitor`],notifications:[`Notifications|通知|通知`,`home`],reports:[`Health Reports|健康报告|健康報告`,`profile`],doctor:[`Doctor Consultation|医生咨询|醫生諮詢`,`profile`],appointment:[`Appointments|预约|預約`,`profile`],orders:[`Order History|历史订单|訂單紀錄`,`canteen`],order:[`Order Tracking|追踪订单|追蹤訂單`,`orders`],meal:[`Meal Details|餐点详情|餐點詳情`,`canteen`],favorites:[`Favorites|收藏|收藏`,`canteen`],cart:[`Your Cart|购物车|購物車`,`canteen`],checkout:[`Checkout|结账|結帳`,`cart`],recycling:[`Patch Recycling|贴片回收|貼片回收`,`profile`],cards:[`Food Card Collection|食物卡片|食物卡片`,`canteen`],settings:[`Settings|设置|設定`,`profile`],journal:[`Daily Journal|日记|日記`,`wellbeing`],moods:[`Mood Calendar|心情日历|心情日曆`,`wellbeing`],reminders:[`Gentle Reminders|温柔提醒|溫柔提醒`,`wellbeing`],onboarding:[`Welcome to Mira|欢迎使用 Mira|歡迎使用 Mira`,`home`]},I=()=>{let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`/`);return[Object.hasOwn(me,e)||Object.hasOwn(F,e)?e:`home`,t]},L=e=>{location.hash=`/`+e},R=(e=``)=>{w(),$(),e&&z(e)};function z(e){let t=document.querySelector(`#toast`);t.textContent=e,t.classList.add(`visible`),clearTimeout(z.timer),z.timer=setTimeout(()=>t.classList.remove(`visible`),2500)}var B=(e,t,n=`View all|查看全部|查看全部`)=>`<div class="section-head"><h2>`+T(e)+`</h2>`+(t?m(t,T(n)+d(`right`,15),`text-link`):``)+`</div>`,V=(e,t)=>`<label class="field"><span>`+T(e)+`</span>`+t+`</label>`,H=(e,t=``,n=`text`,r=``)=>`<input name="`+e+`" type="`+n+`" value="`+f(t)+`" `+r+`>`,he=(e,t=``)=>`<textarea name="`+e+`" rows="3">`+f(t)+`</textarea>`,U=e=>`<button class="primary" type="submit">`+T(e)+`</button>`,W=(e,t)=>`<form class="card stack" data-form="`+e+`">`+t+`</form>`,G=(e,t,n,r=`rose`,i=``)=>m(e,_(r,n)+`<span class="grow"><strong>`+T(t)+`</strong>`+(i?`<small>`+i+`</small>`:``)+`</span>`+d(`right`,17),`row`),K=e=>`<div class="card rows">`+e.join(``)+`</div>`,q=e=>e.length?`<div class="card rows">`+e.join(``)+`</div>`:v(T(`Nothing here yet.|这里还没有记录。|這裡還沒有紀錄。`)),J=e=>`<p class="note">`+d(`help`,16)+T(e)+`</p>`,ge=()=>J(`Simulated readings for demonstration only.|血糖读数仅用于演示。|血糖讀數僅供示範。`),Y=(e,t)=>`<div class="segments">`+Object.entries(t).map(([t,n])=>h(e,T(n),`chip`+(C[e]===t?` selected`:``),`data-value="`+t+`" aria-pressed="`+(C[e]===t)+`"`)).join(``)+`</div>`,X=(e,t,n)=>b.notifications.unshift({title:e,detail:t,to:n,time:Date.now(),read:!1}),Z=e=>b.patchEvents.unshift({type:e,time:Date.now(),patch:b.patch}),_e={day:1,week:7,month:30},ve={day:`Day|天|天`,week:`Week|周|週`,month:`Month|月|月`};function ye(e,t,n=`time`,r=``,i=``){let a=l(Date.now()-((_e[t]||1)-1)*864e5);return e.filter(e=>{let o=typeof e[n]==`string`?e[n]:l(e[n]);return t===`custom`?(!r||o>=r)&&(!i||o<=i):o>=a&&o<=l()})}function be(e,t=!1){if(e.length<2)return t?``:v(T(`Add more readings to see a trend.|添加更多记录以查看趋势。|新增更多紀錄以查看趨勢。`),`activity`);let n=t?62:143,r=t?4:13,i=Math.min(4,...e.map(e=>e.value)),a=Math.max(7,...e.map(e=>e.value)),o=e.map((t,o)=>[r+o*(400-2*r)/(e.length-1),8+(a-t.value)*(n-16)/(a-i)]),s=o.map(([e,t],n)=>(n?`L`:`M`)+e+` `+t).join(` `),c=o.at(-1),l=e.at(-1),u=t?`mini`:`full`;return`<div class="graph `+(t?`mini`:``)+`"><svg viewBox="0 0 400 `+n+`" role="img" aria-label="`+T(`Glucose trend|血糖趋势|血糖趨勢`)+`"><defs><linearGradient id="g-`+u+`" x2="0" y2="1"><stop stop-color="#a9d2bf" stop-opacity=".55"/><stop offset="1" stop-color="#dbeee4" stop-opacity=".06"/></linearGradient></defs>`+[.23,.57,.89].map(e=>`<path d="M0 `+n*e+`H400" stroke="#dce9e0" stroke-dasharray="4 5"/>`).join(``)+`<path class="glucose-area" d="`+s+` L`+c[0]+` `+n+` H`+r+` Z" fill="url(#g-`+u+`)"/><path class="glucose-line `+(C.point<0?`draw-line`:``)+`" pathLength="1" d="`+s+`" fill="none" stroke="#5d947f" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`+o.map(([e,t],n)=>`<circle cx="`+e+`" cy="`+t+`" r="`+(n===(C.point<0?o.length-1:C.point)?4.7:2.4)+`" fill="#fff" stroke="#5d947f" stroke-width="2"/>`).join(``)+`</svg>`+(t?``:`<div class="chart-points">`+e.map((e,t)=>h(`point`,``,`chart-point`,`data-index="`+t+`" aria-label="`+O(e.time)+` `+D(e.time)+` · `+e.value+` mmol/L"`)).join(``)+`</div><div class="graph-labels"><span>`+O(e[0].time)+` · `+D(e[0].time)+`</span><span>`+O(l.time)+` · `+D(l.time)+`</span></div>`)+`</div>`}function xe(){let e=k(),[t,,n,r]=A(e),i=e.value-(b.records.at(-2)?.value??e.value),a=i>.15?`arrow-up`:i<-.15?`arrow-down`:`activity`;return m(`monitor`,`<div class="row clean">`+_(`mint`,`activity`)+`<span class="grow"><strong>`+T(`Glucose overview|血糖概况|血糖概況`)+`</strong><small>`+T(`Simulated reading|模拟读数|模擬讀數`)+`</small></span>`+d(`right`,19)+`</div><div class="glucose-value"><strong>`+e.value.toFixed(1)+`</strong><span>mmol/L</span><span class="reading-trend" aria-label="`+T(i>.15?`Rising|上升|上升`:i<-.15?`Falling|下降|下降`:`Steady|平稳|平穩`)+`">`+d(a,15)+`</span>`+g(r,d(n,13)+T(t))+`</div>`+be(b.records.slice(-8),!0)+`<p class="graph-caption">`+d(`clock`,13)+T(`Updated|更新于|更新於`)+` `+D(e.time)+`</p>`,`card glucose-card`)}function Se(){return`<div class="patch-art `+(M()?A(k())[3]:`off`)+`" role="img" aria-label="`+T(`Demo patch|演示贴片|示範貼片`)+`"><i class="patch-signal" aria-hidden="true"></i><span>`+d(`heart`,24)+`</span></div>`}function Ce(){let e=ue(),t=Math.min(100,b.week/40*100),n=b.logs.find(e=>e.date===l());return`<div class="welcome"><h1>`+E(`Good morning, `+de()+`.`,`早上好，`+de()+`。`,`早晨，`+de()+`。`)+`</h1><p>`+T(`Every little step matters.|每一小步都值得珍惜。|每一小步都值得珍惜。`)+`</p></div><div class="pregnancy"><div class="hero-copy"><span class="hero-label">`+d(`heart`,15)+T(`Your pregnancy journey|你的孕期旅程|你的孕期旅程`)+`</span><h2>`+E(`Week `+b.week,`第 `+b.week+` 周`,`第 `+b.week+` 週`)+`</h2><p>`+T(`Estimated due date|预计预产期|預計預產期`)+` · `+O(b.dueDate)+`</p><div class="journey-progress"><div class="progress-ring" role="progressbar" aria-label="`+T(`Pregnancy progress|孕期进度|孕期進度`)+`" aria-valuenow="`+Math.round(t)+`" style="--progress:`+t+`%"></div><small>`+T(`Growing together, day by day.|一天一天，一起成长。|一天一天，一起成長。`)+`</small></div></div><img alt="" src="`+p(`hero`)+`"></div>`+xe()+`<section>`+B(`Quick actions|快捷操作|快捷操作`)+`<div class="quick">`+[[`monitor`,`Glucose|血糖|血糖`,`activity`,`mint`],[`canteen`,`Order a meal|订餐|訂餐`,`utensils`,`rose`],[`wellbeing`,`Log mood|记心情|記心情`,`smile`,`lavender`],[`reports`,`Report|报告|報告`,`file`,`blue`]].map(([e,t,n,r])=>m(e,_(r,n)+`<span>`+T(t)+`</span>`)).join(``)+`</div></section>`+m(`patch`,Se()+`<span class="grow"><strong>`+T(`Mira Smart Patch|Mira 智能贴片|Mira 智能貼片`)+`</strong><small data-patch-summary>`+le()+`</small></span>`+d(`right`,18),`card row`)+`<section>`+B(`Today’s care|今日关怀|今日關懷`)+K(o.slice(0,3).map((e,t)=>`<label class="row"><input type="checkbox" data-done="`+t+`" `+(b.done[l()+t]?`checked`:``)+`><span>`+T(e)+`</span></label>`))+`</section><section>`+B(`Mira Canteen|Mira 餐厅|Mira 餐廳`,`canteen`,`Explore|探索|探索`)+`<div class="meal-grid">`+[0,1].map(De).join(``)+`</div></section><section>`+B(`How are you feeling?|今天感觉如何？|今天感覺如何？`)+Le(n?.mood)+`</section><section>`+B(`Upcoming appointment|即将到来的预约|即將到來的預約`,`appointment`)+K([G(`appointment`,e?.specialty||`Book a visit|预约产检|預約產檢`,`calendar`,`mint`,e?O(e.date)+` · `+e.time:``)])+`</section>`}function we(){let e=ye(b.records,C.period),t=e[C.point]||e.at(-1),[n,,r,i]=A(k()),a=e.length?[[`Average|平均|平均`,e.reduce((e,t)=>e+t.value,0)/e.length],[`Highest|最高|最高`,Math.max(...e.map(e=>e.value))],[`Lowest|最低|最低`,Math.min(...e.map(e=>e.value))]]:[];return`<div class="card glucose-card"><div class="row clean">`+_(`mint`,`activity`)+`<span class="grow"><strong>`+T(`Current glucose|当前血糖|目前血糖`)+`</strong><small>`+T(`Updated|更新于|更新於`)+` `+D(k().time)+`</small></span>`+g(i,d(r,14)+T(n))+`</div><div class="glucose-value"><strong>`+k().value.toFixed(1)+`</strong><span>mmol/L</span></div>`+Y(`period`,ve)+be(e)+(t?`<p class="graph-caption">`+O(t.time)+` · `+D(t.time)+` · `+t.value.toFixed(1)+` mmol/L</p>`:``)+`</div><div class="stats">`+a.map(([e,t])=>`<div class="card"><small>`+T(e)+`</small><strong>`+t.toFixed(1)+`</strong></div>`).join(``)+`</div>`+K([G(`patch`,`Smart Patch|智能贴片|智能貼片`,`bluetooth`,`mint`,se()),G(`simulator`,`Demo Simulator|场景模拟|情境模擬`,`flask`,`lavender`)])+ge()+`<section>`+B(`Glucose history|血糖记录|血糖紀錄`)+q([...e].reverse().map(e=>`<div class="row"><span class="grow"><strong>`+T(e.context===`after`?`After meal|餐后|餐後`:`Before meal|餐前|餐前`)+`</strong><small>`+O(e.time)+` · `+D(e.time)+`</small></span><strong>`+e.value.toFixed(1)+` <small>mmol/L</small></strong></div>`))+`</section><section>`+B(`Add a demo reading|添加演示读数|新增示範讀數`)+W(`record`,V(`Glucose (mmol/L)|血糖 (mmol/L)|血糖 (mmol/L)`,H(`value`,``,`number`,`required min="0.1" max="35" step="0.1"`))+V(`Meal context|餐前或餐后|餐前或餐後`,`<select name="context"><option value="before">`+T(`Before meal|餐前|餐前`)+`</option><option value="after">`+T(`After meal|餐后|餐後`)+`</option></select>`)+U(`Save reading|保存读数|儲存讀數`))+`</section>`}function Te(){let e=C.patchStep;return`<div class="card device">`+Se()+`<h2>`+f(b.patch)+`</h2>`+g(M()?`normal`:`blue`,d(`bluetooth`,15)+se())+(M()?`<div class="device-meta"><span>`+d(`battery`,18)+` 82%</span><span>`+d(`clock`,17)+` <span data-patch-countdown>`+ce()+`</span></span></div>`:``)+`</div>`+(e===0?`<div class="actions">`+h(`pair-start`,d(`scan`)+T(M()?`Replace patch|更换贴片|更換貼片`:`Connect a patch|连接贴片|連接貼片`))+(M()?``:h(`reconnect`,T(`Reconnect|重新连接|重新連接`),`secondary`))+`</div>`:``)+(e===1?`<div class="card stack"><h2>`+T(`Find your patch|查找贴片|尋找貼片`)+`</h2>`+h(`scan`,d(`scan`)+T(`Simulate QR scan|模拟扫描二维码|模擬掃描二維碼`),`secondary`)+`<form class="stack" data-form="device">`+V(`Device ID|设备编号|裝置編號`,H(`device`,``,`text`,`required minlength="3" maxlength="32" pattern="[A-Za-z0-9\\-]+"`))+U(`Find device|查找设备|尋找裝置`)+`</form></div>`:``)+(e===2?`<div class="card device"><span class="spinner"></span><p>`+T(`Searching for your patch…|正在搜索贴片…|正在尋找貼片…`)+`</p></div>`:``)+(e>=3?`<div class="card stack"><h2>`+f(C.detected)+`</h2><p>`+T([`Device detected|已找到设备|已找到裝置`,`Bluetooth connected|蓝牙已连接|藍牙已連接`,`Patch activated|贴片已激活|貼片已啟用`][e-3])+`</p>`+h(`pair-next`,T([`Connect|连接|連接`,`Activate|激活|啟用`,`Start monitoring|开始监测|開始監測`][e-3]))+`</div>`:``)+`<section>`+B(`Connection history|连接历史|連接紀錄`)+q(b.patchEvents.map(e=>`<div class="row"><span class="grow"><strong>`+T(e.type)+`</strong><small>`+f(e.patch)+`</small></span><small>`+O(e.time)+` · `+D(e.time)+`</small></div>`))+`</section>`}function Ee(){return ge()+K([[`normal`,`Normal glucose|平稳血糖|平穩血糖`,`check`,`mint`],[`high`,`High glucose|偏高血糖|偏高血糖`,`arrow-up`,`rose`],[`low`,`Low glucose|偏低血糖|偏低血糖`,`arrow-down`,`blue`],[`meal`,`After meal|餐后|餐後`,`utensils`,`lavender`],[`disconnect`,`Patch disconnected|贴片断开|貼片中斷`,`bluetooth`,`blue`],[`expire`,`Patch expired|贴片到期|貼片到期`,`clock`,`rose`],[`reset`,`Reset simulation|重置模拟|重設模擬`,`x`,`rose`]].map(([e,t,n,r])=>h(`scenario`,_(r,n)+`<span class="grow">`+T(t)+`</span>`+d(`right`,16),`row button-row`,`data-value="`+e+`"`)))+xe()}function De(e){let[t,r,a,o]=n[e];return m(`meal/`+e,`<img src="`+p(o)+`" alt="" loading="lazy"><div><small>`+T(i[a])+`</small><strong>`+T(t)+`</strong><span>`+N(r)+`</span></div>`,`meal-tile`)}function Q(e=!1){let t=n.map((e,t)=>t).filter(t=>e?b.favorites.includes(t):(C.category===`All`||n[t][2]===C.category)&&(!C.query||[n[t][0],n[t][4]].join(` `).toLowerCase().includes(C.query.toLowerCase())));return(e?``:`<div class="canteen-banner"><div><h2>`+T(`Mira Canteen|Mira 餐厅|Mira 餐廳`)+`</h2><p>`+T(`Thoughtfully prepared meals for your everyday routine.|为日常生活用心准备的餐点。|為日常生活用心準備的餐點。`)+`</p></div>`+d(`utensils`,38)+`</div><div class="search">`+d(`search`,18)+H(`search`,C.query,`search`,`aria-label="`+T(`Search meals|搜索餐点|搜尋餐點`)+`" placeholder="`+T(`Search meals|搜索餐点|搜尋餐點`)+`"`)+`</div>`+Y(`category`,i)+`<div class="actions">`+m(`favorites`,d(`heart`,17)+T(`Favorites|收藏|收藏`),`secondary`)+m(`cart`,d(`bag`,17)+T(`Cart|购物车|購物車`)+` · `+P(),`secondary`)+`</div>`+B(C.category===`All`&&!C.query?`Recommended meals|推荐餐点|推薦餐點`:`Meals|餐点|餐點`))+`<div id="meal-results" class="meal-grid">`+(t.length?t.map(De).join(``):v(T(`No meals found.|没有找到餐点。|找不到餐點。`),`utensils`))+`</div>`+(e?``:K([G(`orders`,`Order history|历史订单|訂單紀錄`,`bag`),G(`cards`,`Food card collection|食物卡片|食物卡片`,`sprout`,`mint`)]))}function Oe(e){let t=n[e];if(!t)return v(T(`Meal unavailable.|餐点不可用。|餐點未能供應。`));let[r,a,o,s,c,l,u,ee]=t,f=b.favorites.includes(e);return`<div class="card meal-detail"><img src="`+p(s)+`" alt="`+T(r)+`"><div class="row clean"><div class="grow">`+g(`rose`,T(i[o]))+`<h2>`+T(r)+`</h2></div>`+h(`favorite`,d(`heart`),f?`icon-button loved`:`icon-button`,`data-id="`+e+`" aria-pressed="`+f+`" aria-label="`+T(`Favorite|收藏|收藏`)+`"`)+`</div><strong class="price">`+N(a)+`</strong><p>`+T(c)+`</p><div class="stats"><div><small>`+T(`Carbohydrate|碳水化合物|碳水化合物`)+`</small><strong>`+u+` g</strong></div><div><small>`+T(`Energy|能量|能量`)+`</small><strong>`+ee+` kcal</strong></div></div><p><strong>`+T(`Allergens|过敏原|致敏原`)+`</strong> · `+T(l)+`</p>`+J(`Simulated nutrition estimates.|营养信息为模拟估算。|營養資料為模擬估算。`)+`</div><div class="card row">`+ke(`quantity`,e,C.quantity)+`<span class="grow"></span>`+h(`add-cart`,d(`bag`,16)+T(`Add to cart|加入购物车|加入購物車`),`primary`,`data-id="`+e+`"`)+`</div>`+m(`cart`,T(`View cart|查看购物车|查看購物車`)+` · `+P(),`secondary`)}function ke(e,t,n){return`<div class="quantity">`+h(e,d(`minus`,16),`icon-button`,`data-id="`+t+`" data-delta="-1" aria-label="`+T(`Decrease quantity|减少数量|減少數量`)+`"`)+`<strong>`+n+`</strong>`+h(e,d(`plus`,16),`icon-button`,`data-id="`+t+`" data-delta="1" aria-label="`+T(`Increase quantity|增加数量|增加數量`)+`"`)+`</div>`}var Ae=e=>Object.entries(e).reduce((e,[t,r])=>e+n[t][1]*r,0),je=20;function Me(e){return`<div class="totals"><div><span>`+T(`Subtotal|小计|小計`)+`</span><span>`+N(Ae(e))+`</span></div><div><span>`+T(`Delivery fee|配送费|運費`)+`</span><span>`+N(je)+`</span></div><div><strong>`+T(`Total|合计|合計`)+`</strong><strong>`+N(Ae(e)+je)+`</strong></div></div>`}function Ne(e=!1){return P()?q(Object.entries(b.cart).map(([t,r])=>`<div class="row"><img class="meal-thumb" alt="" src="`+p(n[t][3])+`"><div class="grow"><strong>`+T(n[t][0])+`</strong><small>`+N(n[t][1])+(e?` × `+r:``)+`</small></div>`+(e?``:ke(`cart-quantity`,t,r)+`</div><div class="row remove">`+h(`remove-cart`,d(`trash`,15)+T(`Remove|移除|移除`),`quiet`,`data-id="`+t+`"`))+`</div>`))+`<div class="card">`+Me(b.cart)+`</div>`+(e?W(`checkout`,V(`Demo delivery address|演示配送地址|示範配送地址`,H(`address`,`Mira Demo Studio, Central, Hong Kong`,`text`,`required maxlength="160"`))+`<div class="row clean">`+_(`mint`,`checked`)+`<span>`+T(`Mock payment|模拟支付|模擬付款`)+`</span></div>`+U(`Place simulated order|提交模拟订单|提交模擬訂單`)):m(`checkout`,T(`Continue to checkout|前往结账|前往結帳`),`primary`)):v(T(`Your cart is empty.|购物车是空的。|購物車是空的。`),`bag`)+m(`canteen`,T(`Explore the menu|浏览菜单|瀏覽餐牌`),`primary`)}function Pe(){return q(b.orders.map(e=>G(`order/`+e.id,`#`+e.id,`bag`,`rose`,O(e.time)+` · `+T(a[e.stage])+` · `+N(Ae(e.items)+je))))+m(`canteen`,T(`Explore the menu|浏览菜单|瀏覽餐牌`),`secondary`)}function Fe(e){let t=b.orders.find(t=>t.id===e);return t?`<div class="card stack"><h2>#`+f(e)+`</h2><p>`+d(`pin`,16)+` `+f(t.address)+`</p><p>`+T(`Simulated delivery|模拟配送|模擬配送`)+` · `+D(t.time+21e5)+`</p><ol class="timeline">`+a.map((e,n)=>`<li class="`+(n<=t.stage?`complete`:``)+`">`+_(n<=t.stage?`mint`:`neutral`,[`check`,`utensils`,`truck`,`package`][n])+T(e)+`</li>`).join(``)+`</ol>`+(t.stage<3?h(`advance-order`,T(`Advance demo status|推进演示配送状态|推進示範配送狀態`),`primary`,`data-id="`+e+`"`):m(`cards`,T(`See unlocked food cards|查看已解锁食物卡|查看已解鎖食物卡`),`primary`))+`</div>`+q(Object.entries(t.items).map(([e,t])=>`<div class="row"><strong class="grow">`+T(n[e][0])+`</strong><span>× `+t+`</span></div>`))+`<div class="card">`+Me(t.items)+`</div>`+h(`reorder`,T(`Reorder|再订一次|再次訂購`),`secondary`,`data-id="`+e+`"`):v(T(`Order unavailable.|找不到订单。|找不到訂單。`),`bag`)}function Ie(){let e=new Set(b.orders.filter(e=>e.stage===3).flatMap(e=>Object.keys(e.items).map(e=>n[e][8])));return`<p>`+T(`Mira meal packaging becomes an alphabet collection. Complete a demo delivery to unlock your food cards.|Mira 餐盒图案可收集成英文卡片。完成演示配送即可解锁。|Mira 餐盒圖案可收集成英文卡片。完成示範配送即可解鎖。`)+`</p><div class="food-grid">`+s.map((t,n)=>{let r=e.has(n);return`<div class="card food-card `+pe[n]+`"><span>`+[`A`,`B`,`C`,`E`][n]+`</span>`+(r?`<img src="`+p(`card-`+n)+`" alt="">`:`<div class="locked-card">`+d(`lock`,25)+`</div>`)+`<strong>`+T(t)+`</strong><small>`+T(r?`Unlocked|已解锁|已解鎖`:`Locked|未解锁|未解鎖`)+`</small></div>`}).join(``)+`</div>`}function Le(e){return`<div class="mood-choices">`+r.map((t,n)=>h(`mood`,_(pe[n],fe[n])+`<span>`+T(t)+`</span>`,`mood-button`,`data-value="`+n+`" aria-pressed="`+(e===n)+`"`)).join(``)+`</div>`}function Re(){let e=b.logs.find(e=>e.date===l()),t=C.breathing;return`<div class="wellbeing-banner"><div><h2>`+T(`A moment for you|留一点时间给自己|留一點時間給自己`)+`</h2><p>`+T(`Your wellbeing matters, too.|你的感受也很重要。|你的感受也很重要。`)+`</p></div>`+d(`flower`,53)+`</div><section>`+B(`Daily mood check-in|今日心情|今日心情`)+`<div class="card stack">`+Le(e?.mood)+`<form class="stack" data-form="mood-note">`+V(`How was your day?|今天过得怎么样？|今天過得怎麼樣？`,he(`note`,e?.note))+U(`Save check-in|保存心情|儲存心情`)+`</form></div></section>`+K([G(`journal`,`Daily journal|日记|日記`,`journal`,`rose`),G(`moods`,`Mood calendar|心情日历|心情日曆`,`calendar`,`lavender`),G(`reminders`,`Gentle reminders|温柔提醒|溫柔提醒`,`bell`,`mint`)])+`<section>`+B(`Breathing break|呼吸休息|呼吸休息`)+`<div class="card breathing"><div class="breath-orb `+t+`"><i aria-hidden="true"></i><i aria-hidden="true"></i>`+d(`wind`,30)+`</div><p>`+T(t===`running`?`Breathe in and out at a comfortable pace.|按舒适的节奏呼吸。|按舒適的節奏呼吸。`:`Take a moment for yourself.|留一点时间给自己。|留一點時間給自己。`)+`</p><div class="actions">`+h(`breathe`,T(t===`running`?`Pause|暂停|暫停`:t===`paused`?`Resume|继续|繼續`:`Start|开始|開始`),`primary`,`data-value="`+(t===`running`?`paused`:`running`)+`"`)+(t===`idle`?``:h(`breathe`,T(`Finish|结束|結束`),`secondary`,`data-value="idle"`))+`</div></div></section>`}function ze(){let e=b.logs.find(e=>e.date===C.edit),t=`<select name="mood"><option value="">`+T(`Choose a mood|选择心情|選擇心情`)+`</option>`+r.map((t,n)=>`<option value="`+n+`" `+(e?.mood===n?`selected`:``)+`>`+T(t)+`</option>`).join(``)+`</select>`;return W(`journal`,V(`Date|日期|日期`,H(`date`,e?.date||C.edit||l(),`date`,`required max="`+l()+`"`))+V(`Sleep (hours)|睡眠时长 (小时)|睡眠時間 (小時)`,H(`sleep`,e?.sleep||``,`number`,`min="0" max="24" step="0.5"`))+V(`Meals|餐食|餐食`,H(`meals`,e?.meals))+V(`Physical activity|活动|活動`,H(`activity`,e?.activity))+V(`Mood|心情|心情`,t)+V(`Personal notes|个人笔记|個人筆記`,he(`note`,e?.note))+U(e?`Update entry|更新记录|更新紀錄`:`Save entry|保存记录|儲存紀錄`))+B(`Journal history|日记历史|日記紀錄`)+q([...b.logs].sort((e,t)=>t.date.localeCompare(e.date)).map(e=>`<div class="row"><button class="grow log-entry" data-action="edit-log" data-id="`+e.date+`"><strong>`+O(e.date)+`</strong><small>`+f([e.mood==null?``:T(r[e.mood]),e.note||e.meals||e.activity].filter(Boolean).join(` · `))+`</small></button>`+h(`delete-log`,d(`trash`,17),`icon-button`,`data-id="`+e.date+`" aria-label="`+T(`Delete entry|删除记录|刪除紀錄`)+`"`)+`</div>`))}function Be(){let e=_e[C.moodPeriod],t=ye(b.logs,C.moodPeriod,`date`).filter(e=>e.mood!=null);return Y(`moodPeriod`,{week:`Week|周|週`,month:`Month|月|月`})+`<div class="card calendar"><div class="calendar-grid">`+Array.from({length:e},(n,i)=>{let a=l(Date.now()-(e-i-1)*864e5),o=t.find(e=>e.date===a);return h(`calendar-edit`,`<small>`+O(a)+`</small>`+d(o?fe[o.mood]:`minus`,19),`cal-day `+(o?pe[o.mood]:``),`data-id="`+a+`" aria-label="`+O(a)+(o?` `+T(r[o.mood]):``)+`"`)}).join(``)+`</div></div><div class="card stack">`+r.map((e,n)=>{let r=t.filter(e=>e.mood===n).length;return`<div class="mood-trend"><span>`+T(e)+`</span><progress value="`+r+`" max="`+Math.max(1,t.length)+`"></progress><strong>`+r+`</strong></div>`}).join(``)+`</div>`}function Ve(){return W(`reminders`,o.map((e,t)=>`<label class="row clean"><input name="enabled`+t+`" type="checkbox" `+(b.reminders[t]?.enabled?`checked`:``)+`><span class="grow">`+T(e)+`</span>`+H(`time`+t,b.reminders[t]?.time||[`12:30`,`20:00`,`09:00`,`10:00`,`21:00`][t],`time`,`aria-label="`+T(e)+`"`)+`</label>`).join(``)+U(`Save reminders|保存提醒|儲存提醒`))+J(`Reminders appear in the app when it is open.|应用打开时会显示提醒。|應用程式開啟時會顯示提醒。`)}function He(){return`<div class="card profile-hero"><div class="avatar large">`+f(b.name.slice(0,1).toUpperCase())+`</div><div><h2>`+f(b.name)+`</h2><p>`+E(`Pregnancy week `+b.week,`孕期第 `+b.week+` 周`,`孕期第 `+b.week+` 週`)+`</p>`+g(`rose`,T(`Demo account|演示账户|示範帳戶`))+`</div></div>`+K([G(`reports`,`Health reports|健康报告|健康報告`,`file`,`mint`),G(`doctor`,`Doctor consultation|医生咨询|醫生諮詢`,`doctor`,`blue`),G(`appointment`,`Appointments|预约|預約`,`calendar`,`lavender`)])+K([G(`orders`,`Order history|历史订单|訂單紀錄`,`bag`),G(`favorites`,`Favorites|收藏|收藏`,`heart`),G(`cards`,`Food card collection|食物卡片|食物卡片`,`sprout`,`mint`),G(`recycling`,`Patch recycling|贴片回收|貼片回收`,`recycle`,`mint`)])+K([G(`settings`,`Settings|设置|設定`,`settings`,`lavender`),G(`simulator`,`Demo simulator|场景模拟|情境模擬`,`flask`,`blue`),G(`onboarding`,`Welcome guide|使用指南|使用指南`,`sparkles`)])+h(`sign-out`,T(`Sign out of demo|退出演示|登出演示`),`secondary`)}function Ue(){return W(`profile`,V(`Demo name|演示名称|示範名稱`,H(`name`,b.name,`text`,`required maxlength="45"`))+V(`Age|年龄|年齡`,H(`age`,b.age,`number`,`min="18" max="65" required`))+V(`Occupation|职业|職業`,H(`occupation`,b.occupation,`text`,`maxlength="60"`))+V(`Pregnancy week|孕期周数|孕期週數`,H(`week`,b.week,`number`,`min="1" max="42" required`))+U(`Save profile|保存资料|儲存資料`))+`<div class="card row"><strong class="grow">`+T(`Language|语言|語言`)+`</strong>`+Qe()+`</div>`}function We(){let e=(e,t=`time`)=>ye(e,C.report,t,C.from,C.to),t=e(b.logs,`date`);return{readings:e(b.records),sections:[[`Glucose records|血糖记录|血糖紀錄`,e(b.records).map(e=>[O(e.time)+` · `+D(e.time),e.value.toFixed(1)+` mmol/L · `+T(A(e)[0])])],[`Meal history|用餐历史|用餐紀錄`,e(b.orders).map(e=>[O(e.time),Object.keys(e.items).map(t=>T(n[t][0])+` × `+e.items[t]).join(`, `)+` · `+T(a[e.stage])])],[`Mood history|心情历史|心情紀錄`,t.filter(e=>e.mood!=null).map(e=>[O(e.date),T(r[e.mood])])],[`Patch usage|贴片使用|貼片使用`,e(b.patchEvents).map(e=>[O(e.time),T(e.type)+` · `+e.patch])],[`Personal notes|个人笔记|個人筆記`,t.filter(e=>e.note).map(e=>[O(e.date),e.note])]]}}function Ge(){let{readings:e,sections:t}=We();return Y(`report`,{...ve,custom:`Custom|自定义|自訂`})+(C.report===`custom`?W(`report-range`,V(`Start date|开始日期|開始日期`,H(`from`,C.from,`date`,`required`))+V(`End date|结束日期|結束日期`,H(`to`,C.to,`date`,`required`))+U(`Apply dates|应用日期|套用日期`)):``)+`<div class="card report-card"><h2>`+T(`Report preview|报告预览|報告預覽`)+`</h2>`+ge()+be(e,!0)+t.map(([e,t])=>`<section><h3>`+T(e)+`</h3>`+(t.length?t.map(([e,t])=>`<div class="report-row"><span>`+f(e)+`</span><strong>`+f(t)+`</strong></div>`).join(``):`<p>`+T(`No entries in this period.|这段时间没有记录。|這段時間沒有紀錄。`)+`</p>`)+`</section>`).join(``)+`</div><div class="actions">`+h(`export`,d(`download`,17)+T(`Download CSV|下载 CSV|下載 CSV`))+h(`print`,T(`Print / PDF|打印 / PDF|列印 / PDF`),`secondary`)+`</div>`}function Ke(){return J(`Demo bookings only.|预约仅用于演示。|預約僅供示範。`)+q([...b.appointments].sort((e,t)=>(e.date+e.time).localeCompare(t.date+t.time)).map(e=>`<div class="row">`+_(`mint`,`calendar`)+`<span class="grow"><strong>`+T(e.specialty)+`</strong><small>`+O(e.date)+` · `+f(e.time)+`</small></span>`+h(`cancel-appt`,d(`x`,17),`icon-button`,`data-id="`+e.id+`" aria-label="`+T(`Cancel booking|取消预约|取消預約`)+`"`)+`</div>`))+W(`appointment`,V(`Visit type|预约类型|預約類型`,`<select name="specialty">`+[`Antenatal follow-up|产检复诊|產檢覆診`,`Nutrition consultation|营养咨询|營養諮詢`,`Glucose report review|血糖报告回顾|血糖報告回顧`].map((e,t)=>`<option value="`+t+`">`+T(e)+`</option>`).join(``)+`</select>`)+V(`Date|日期|日期`,H(`date`,``,`date`,`required min="`+l()+`"`))+V(`Time (Hong Kong)|时间（香港）|時間（香港）`,H(`time`,`10:30`,`time`,`required`))+U(`Book demo appointment|预约演示产检|預約示範產檢`))}function qe(){return J(`Simulated consultation inbox.|模拟咨询收件箱。|模擬諮詢收件箱。`)+K([G(`reports`,`Preview health report|预览健康报告|預覽健康報告`,`file`,`mint`),G(`appointment`,`Book an appointment|预约|預約`,`calendar`,`lavender`)])+q(b.messages.map(e=>`<div class="row">`+_(`blue`,`doctor`)+`<span class="grow"><strong>`+f(e.text)+`</strong><small>`+T(`Received by demo inbox|演示收件箱已收到|示範收件箱已收到`)+` · `+O(e.time)+(e.attach?` · `+T(`Report attached|已附报告|已附報告`):``)+`</small></span></div>`))+W(`doctor`,V(`Message|消息|訊息`,`<textarea name="message" required maxlength="500" rows="4"></textarea>`)+`<label class="row clean"><input type="checkbox" name="attach"> `+T(`Attach current report|附加当前报告|附加目前報告`)+`</label>`+U(`Send demo message|发送演示消息|傳送示範訊息`))}function Je(){return`<div class="recycle-banner"><div><h2>`+T(`Give your patch another life|为贴片开启新旅程|為貼片開啟新旅程`)+`</h2><p>`+T(`Log the return of a used demo patch.|记录已使用演示贴片的归还。|記錄已使用示範貼片的歸還。`)+`</p></div>`+d(`recycle`,40)+`</div>`+W(`recycle`,V(`Patch ID|贴片编号|貼片編號`,H(`patch`,b.patch,`text`,`required maxlength="32"`))+V(`Return method|归还方式|歸還方式`,`<select name="method"><option value="0">`+T(`Demo clinic drop-off|演示诊所回收|示範診所回收`)+`</option><option value="1">`+T(`Demo mail-back|演示邮寄回收|示範郵寄回收`)+`</option></select>`)+U(`Log patch return|记录贴片归还|記錄貼片歸還`))+B(`Return history|回收记录|回收紀錄`)+q(b.recycle.map(e=>`<div class="row">`+_(`mint`,`recycle`)+`<div class="grow"><strong>`+f(e.patch)+`</strong><small>`+T(e.method)+` · `+O(e.time)+`</small></div>`+g(`normal`,d(`check`,14)+T(`Logged|已记录|已記錄`))+`</div>`))}function Ye(){return(b.notifications.some(e=>!e.read)?h(`read-all`,T(`Mark all as read|全部标记为已读|全部標記為已讀`),`secondary`):``)+q(b.notifications.map((e,t)=>h(`notification`,_(e.read?`neutral`:`rose`,`bell`)+`<span class="grow"><strong>`+T(e.title)+`</strong><small>`+T(e.detail)+` · `+O(e.time)+` `+D(e.time)+`</small></span>`+d(`right`,17),`row button-row`,`data-id="`+t+`"`)))}function Xe(){let e=[[`Welcome to Mira|欢迎使用 Mira|歡迎使用 Mira`,`Every Miracle, Carefully Guarded.|用心守护每一个奇迹。|用心守護每一個奇蹟。`,`heart`],[`Gentle Health Monitoring|温柔健康监测|溫柔健康監測`,`Explore the smart patch concept and daily glucose records.|体验智能贴片概念和日常血糖记录。|體驗智能貼片概念和日常血糖紀錄。`,`activity`],[`Care Beyond Numbers|数字之外的关怀|數字以外的關懷`,`Make space for meals, emotions and your health journey.|照顾饮食、情绪与健康旅程。|照顧飲食、情緒與健康旅程。`,`care`],[`Get Started|开始体验|開始體驗`,`Explore with Irene Lau, a teacher in week 26 of pregnancy.|以怀孕第 26 周的教师 Irene Lau 身份体验。|以懷孕第 26 週的教師 Irene Lau 身份體驗。`,`sparkles`]],[t,n,r]=e[C.onboarding];return`<div class="card intro">`+(C.onboarding===0?`<img src="`+p(`hero`)+`" alt="">`:_(`rose`,r))+`<h2>`+T(t)+`</h2><p>`+T(n)+`</p><div class="dots">`+e.map((e,t)=>`<span class="`+(t===C.onboarding?`current`:``)+`"></span>`).join(``)+`</div></div>`+(C.onboarding<3?h(`next-intro`,T(`Continue|继续|繼續`)):h(`explore`,T(`Explore demo|体验演示|體驗示範`))+h(`demo-signin`,T(`Sign in to demo|登录演示账户|登入示範帳戶`),`secondary`)+W(`demo-account`,V(`Demo name|演示名称|示範名稱`,H(`name`,``,`text`,`required maxlength="45"`))+U(`Create demo account|创建演示账户|建立示範帳戶`)))+(C.onboarding>0?h(`prev-intro`,T(`Previous|上一步|上一步`),`quiet`):h(`explore`,T(`Explore demo|体验演示|體驗示範`),`quiet`))}var Ze={home:Ce,monitor:we,patch:Te,simulator:Ee,canteen:()=>Q(),meal:e=>Oe(Number(e)),favorites:()=>Q(!0),cart:()=>Ne(),checkout:()=>Ne(!0),orders:Pe,order:Fe,cards:Ie,wellbeing:Re,journal:ze,moods:Be,reminders:Ve,profile:He,settings:Ue,reports:Ge,doctor:qe,appointment:Ke,recycling:Je,notifications:Ye,onboarding:Xe};function Qe(){return`<div class="languages" aria-label="Language">`+e.map((e,t)=>h(`language`,[`EN`,`简`,`繁`][t],e===b.lang?`active`:``,`data-value="`+e+`" aria-pressed="`+(e===b.lang)+`" aria-label="`+[`English`,`简体中文`,`繁體中文`][t]+`"`)).join(``)+`</div>`}function $e(){return`<div class="app-shell login-shell"><header class="login-header"><div class="brand"><span class="brand-icon">`+d(`heart`,21)+`</span><span class="wordmark">mira<span>.</span></span></div>`+Qe()+`</header><main class="page-login"><div class="login-art" aria-hidden="true"><img src="`+p(`login`)+`" alt=""><span class="login-float login-heart">`+d(`heart`,23)+`</span><span class="login-float login-sparkle">`+d(`sparkles`,20)+`</span></div><section class="login-panel"><h1>`+T(`Welcome to Mira|欢迎来到 Mira|歡迎來到 Mira`)+`</h1><p>`+T(`Every Miracle, Carefully Guarded.|用心守护每一个奇迹。|用心守護每一個奇蹟。`)+`</p><form class="login-form" data-form="login" autocomplete="off">`+V(`Demo email|演示邮箱|示範電郵`,H(`email`,re,`email`,`required autocapitalize="off" spellcheck="false"`))+`<div class="login-code">`+V(`Demo access code|演示访问码|示範存取碼`,H(`code`,ie,`password`,`required`))+h(`show-code`,T(`Show|显示|顯示`),`quiet`,`aria-pressed="false"`)+`</div><p class="login-error" role="alert" hidden></p>`+U(`Sign in to demo|登录演示|登入示範`)+`</form>`+h(`guest`,T(`Explore as a guest|以访客身份体验|以訪客身分體驗`),`secondary`)+`<p class="login-note">`+d(`lock`,14)+T(`Use the prefilled demo details.|请使用预填的演示资料。|請使用預填的示範資料。`)+`</p></section></main></div>`}function $(){!oe&&I()[0]!==`login`&&history.replaceState(null,``,`#/login`);let[e,t]=I(),n=F[e]?.[1],r=T((me[e]||F[e])[0]),i=b.notifications.some(e=>!e.read);document.documentElement.lang=b.lang,document.title=`Mira · `+r,e===`login`?y.innerHTML=$e():(y.innerHTML=`<div class="app-shell"><header class="topbar"><div class="top-inner">`+m(`home`,`<span class="brand-icon">`+d(`heart`,21)+`</span><span class="wordmark">mira<span>.</span></span>`,`brand`)+`<div class="top-actions">`+Qe()+m(`notifications`,d(`bell`,21)+(i?`<span class="notification-dot"></span>`:``),`icon-button notification`)+m(`profile`,`<span class="avatar">`+f(b.name.charAt(0).toUpperCase())+`</span>`,`avatar-link`)+`</div></div></header><main class="page page-`+e+`">`+(e===`home`?``:`<div class="page-heading">`+(n?m(n,d(`left`,22),`icon-button back`):``)+`<h1>`+r+`</h1>`+(e===`canteen`?m(`cart`,d(`bag`,20)+`<span>`+P()+`</span>`,`icon-button cart-link`):``)+`</div>`)+Ze[e](t)+`</main><nav class="bottom" aria-label="`+T(`Main navigation|主导航|主導覽`)+`">`+Object.entries(me).map(([t,[r,i]])=>{let a=e===t||n===t||F[n]?.[1]===t;return`<a href="#/`+t+`" `+(a?`aria-current="page"`:``)+`><span>`+d(i,22)+`</span><small>`+T(r)+`</small></a>`}).join(``)+`</nav><div role="status" id="toast" class="toast"></div></div>`,y.querySelector(`.brand`).setAttribute(`aria-label`,`Mira`),y.querySelector(`.notification`).setAttribute(`aria-label`,T(`Notifications|通知|通知`)),y.querySelector(`.avatar-link`).setAttribute(`aria-label`,T(`Profile|我的|我的`)),y.querySelector(`.back`)?.setAttribute(`aria-label`,T(`Back|返回|返回`)),y.querySelector(`.cart-link`)?.setAttribute(`aria-label`,T(`Cart|购物车|購物車`)))}function et(e){b.recycle.some(t=>t.patch===e.toUpperCase())?z(T(`This patch has been returned. Use a new device ID.|此贴片已回收，请使用新的设备编号。|此貼片已回收，請使用新的裝置編號。`)):(C.detected=e,C.patchStep=2,$(),setTimeout(()=>{C.patchStep===2&&(C.patchStep=3,I()[0]===`patch`&&$())},650))}function tt(e,t,n){b.records.push({value:e,scenario:t,context:n,time:Date.now()}),C.point=-1}function nt(e){if(e===`reset`){let e=u();Object.assign(b,{active:e.active,activated:e.activated,patch:e.patch,records:e.records,patchEvents:e.patchEvents,notifications:b.notifications.filter(e=>e.to!==`monitor`&&e.to!==`patch`)});return}if(e===`disconnect`||e===`expire`){b.active=e===`expire`,b.active&&(b.activated=Date.now()-864e5),Z(e===`expire`?`Expired|已到期|已到期`:`Disconnected|已断开|已中斷`),X(`Smart Patch|智能贴片|智能貼片`,e===`expire`?`Expired|已到期|已到期`:`Disconnected|已断开|已中斷`,`patch`);return}let[t,n]=c[e];tt(n,e,e===`meal`?`after`:`before`),X(`Simulated glucose update|模拟血糖更新|模擬血糖更新`,t,`monitor`)}function rt(e,t){let n=b.logs.find(t=>t.date===e);n?Object.assign(n,t):b.logs.unshift({date:e,...t})}function it(){let e=e=>{let t=String(e);return`"`+(/^[=+@\-\t\r\n]/.test(t)?`'`:``)+t.replaceAll(`"`,`""`)+`"`},t=[[T(`Section|分类|分類`),T(`Date|日期|日期`),T(`Entry|记录|紀錄`)],...We().sections.flatMap(([e,t])=>t.map(t=>[T(e),...t]))],n=URL.createObjectURL(new Blob([`﻿`+t.map(t=>t.map(e).join(`,`)).join(`\r
`)],{type:`text/csv;charset=utf-8`})),r=document.createElement(`a`);r.href=n,r.download=`mira-health-report-`+l()+`.csv`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}var at={"show-code":(e,t)=>{let n=y.querySelector(`[name="code"]`),r=n.type===`password`;n.type=r?`text`:`password`,t.textContent=T(r?`Hide|隐藏|隱藏`:`Show|显示|顯示`),t.setAttribute(`aria-pressed`,String(r))},guest:()=>S(!0),"sign-out":()=>S(!1),language:({value:e})=>{b.lang=e,R()},period:({value:e})=>{C.period=e,C.point=-1,$()},category:({value:e})=>{C.category=e,$()},report:({value:e})=>{C.report=e,$()},moodPeriod:({value:e})=>{C.moodPeriod=e,$()},point:({index:e})=>{C.point=Number(e),$(),y.querySelector(`[data-index="`+e+`"]`)?.focus()},"pair-start":()=>{C.patchStep=1,$()},scan:()=>et(`MIRA-`+String(Date.now()).slice(-6)),"pair-next":()=>{C.patchStep<5?(C.patchStep++,$()):(b.patch=C.detected,b.activated=Date.now(),b.active=!0,C.patchStep=0,Z(`Activated|已激活|已啟用`),X(`Smart Patch|智能贴片|智能貼片`,`Connected|已连接|已連接`,`patch`),R(T(`Patch connected|贴片已连接|貼片已連接`)))},reconnect:()=>{!j()||b.recycle.some(e=>e.patch===b.patch.toUpperCase())?(C.patchStep=1,$()):(b.active=!0,Z(`Reconnected|已重新连接|已重新連接`),R())},scenario:({value:e})=>{nt(e),R(T(`Simulation updated|模拟已更新|模擬已更新`))},favorite:({id:e})=>{let t=Number(e);b.favorites=b.favorites.includes(t)?b.favorites.filter(e=>e!==t):[...b.favorites,t],R()},quantity:({delta:e})=>{C.quantity=Math.max(1,Math.min(99,C.quantity+Number(e))),$()},"add-cart":({id:e})=>{b.cart[e]=Math.min(99,(b.cart[e]||0)+C.quantity),R(T(`Added to cart|已加入购物车|已加入購物車`))},"cart-quantity":({id:e,delta:t})=>{let n=Math.min(99,b.cart[e]+Number(t));n>0?b.cart[e]=n:delete b.cart[e],R()},"remove-cart":({id:e})=>{delete b.cart[e],R()},"advance-order":({id:e})=>{let t=b.orders.find(t=>t.id===e);t.stage>=3||(t.stage++,X(`Mira Canteen|Mira 餐厅|Mira 餐廳`,a[t.stage],`order/`+e),R())},reorder:({id:e})=>{let t=b.orders.find(t=>t.id===e);Object.entries(t.items).forEach(([e,t])=>{b.cart[e]=Math.min(99,(b.cart[e]||0)+t)}),w(),L(`cart`)},mood:({value:e})=>{let t=y.querySelector(`[data-form="mood-note"] textarea`)?.value;rt(l(),{mood:Number(e)}),R(T(`Mood logged|已记录心情|已記錄心情`)),t!==void 0&&(y.querySelector(`[data-form="mood-note"] textarea`).value=t)},"edit-log":({id:e})=>{C.edit=e,$(),window.scrollTo(0,0)},"calendar-edit":({id:e})=>{C.edit=e,L(`journal`)},"delete-log":({id:e})=>{b.logs=b.logs.filter(t=>t.date!==e),C.edit=``,R()},breathe:({value:e})=>{C.breathing=e,$()},export:it,print:()=>window.print(),"cancel-appt":({id:e})=>{b.appointments=b.appointments.filter(t=>t.id!==e),R()},"read-all":()=>{b.notifications.forEach(e=>{e.read=!0}),R()},notification:({id:e})=>{let t=b.notifications[e];t.read=!0,w(),L(t.to)},"next-intro":()=>{C.onboarding++,$()},"prev-intro":()=>{C.onboarding--,$()},explore:()=>{b.onboarded=!0,w(),L(`home`)},"demo-signin":()=>{b.name=`Irene Lau`,at.explore()}},ot=[`Antenatal follow-up|产检复诊|產檢覆診`,`Nutrition consultation|营养咨询|營養諮詢`,`Glucose report review|血糖报告回顾|血糖報告回顧`],st={login:e=>{if(e.get(`email`).trim().toLowerCase()===re&&e.get(`code`)===ie){S(!0);return}let t=y.querySelector(`.login-error`);t.textContent=T(`Use irene@mira.example and the demo code mira26.|请使用 irene@mira.example 和演示码 mira26。|請使用 irene@mira.example 和示範碼 mira26。`),t.hidden=!1},record:e=>{let t=e.get(`context`);tt(Number(e.get(`value`)),t===`after`?`meal`:`normal`,t),R(T(`Reading saved|读数已保存|讀數已儲存`))},device:e=>et(e.get(`device`).trim()),checkout:e=>{if(!P())return;let t=Date.now().toString(36).toUpperCase();b.orders.unshift({id:t,items:{...b.cart},address:e.get(`address`).trim(),time:Date.now(),stage:0}),b.cart={},X(`Mira Canteen|Mira 餐厅|Mira 餐廳`,a[0],`order/`+t),w(),L(`order/`+t)},"mood-note":e=>{rt(l(),{note:e.get(`note`)}),R(T(`Check-in saved|心情已保存|心情已儲存`))},journal:e=>{let{date:t,mood:n,...r}=Object.fromEntries(e);C.edit&&C.edit!==t&&(b.logs=b.logs.filter(e=>e.date!==C.edit)),rt(t,{...r,mood:n===``?null:Number(n)}),C.edit=``,R(T(`Journal saved|日记已保存|日記已儲存`))},reminders:e=>{o.forEach((t,n)=>{b.reminders[n]={...b.reminders[n],enabled:e.has(`enabled`+n),time:e.get(`time`+n)}}),R(T(`Reminders saved|提醒已保存|提醒已儲存`))},profile:e=>{b.name=e.get(`name`).trim()||b.name,b.age=Number(e.get(`age`)),b.occupation=e.get(`occupation`).trim();let t=Number(e.get(`week`));t!==b.week&&(b.dueDate=l(Date.now()+(40-t)*7*864e5)),b.week=t,R(T(`Profile saved|资料已保存|資料已儲存`))},"report-range":e=>{e.get(`from`)>e.get(`to`)?z(T(`Choose an end date on or after the start date.|结束日期不能早于开始日期。|結束日期不能早於開始日期。`)):(C.from=e.get(`from`),C.to=e.get(`to`),$())},appointment:e=>{let t=e.get(`time`),n=e.get(`date`);new Date(n+`T`+t+`:00+08:00`).getTime()<=Date.now()?z(T(`Choose a future appointment time.|请选择未来的预约时间。|請選擇未來的預約時間。`)):(b.appointments.push({id:String(Date.now()),date:n,time:t,specialty:ot[Number(e.get(`specialty`))]}),X(`Appointment booked|预约已确认|預約已確認`,ot[Number(e.get(`specialty`))],`appointment`),R())},doctor:e=>{let t=e.get(`message`).trim();t&&(b.messages.unshift({text:t,attach:e.has(`attach`)?We():null,time:Date.now()}),R(T(`Demo message sent|演示消息已发送|示範訊息已傳送`)))},recycle:e=>{let t=e.get(`patch`).trim().toUpperCase();t&&(b.recycle.some(e=>e.patch===t)?z(T(`This patch return is already logged.|此贴片已记录归还。|此貼片已記錄歸還。`)):(b.recycle.unshift({patch:t,method:e.get(`method`)===`0`?`Demo clinic drop-off|演示诊所回收|示範診所回收`:`Demo mail-back|演示邮寄回收|示範郵寄回收`,time:Date.now()}),t===b.patch.toUpperCase()&&b.active&&(b.active=!1,Z(`Returned for recycling|已归还回收|已歸還回收`)),R(T(`Patch return logged|贴片归还已记录|貼片歸還已記錄`))))},"demo-account":e=>{b.name=e.get(`name`).trim()||b.name,at.explore()}};y.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);t&&at[t.dataset.action]?.(t.dataset,t)}),y.addEventListener(`submit`,e=>{e.preventDefault(),st[e.target.dataset.form]?.(new FormData(e.target))}),y.addEventListener(`change`,e=>{e.target.dataset.done!==void 0&&(b.done[l()+e.target.dataset.done]=e.target.checked,w())}),y.addEventListener(`input`,e=>{if(e.target.name!==`search`)return;C.query=e.target.value;let t=document.createElement(`template`);t.innerHTML=Q(),y.querySelector(`#meal-results`).innerHTML=t.content.querySelector(`#meal-results`).innerHTML}),window.addEventListener(`hashchange`,()=>{C.quantity=1,I()[0]===`onboarding`&&(C.onboarding=0),I()[0]!==`patch`&&(C.patchStep=0),$(),window.scrollTo(0,0)});function ct(){let e=new Intl.DateTimeFormat(`en-GB`,{hour:`2-digit`,minute:`2-digit`,hourCycle:`h23`,timeZone:`Asia/Hong_Kong`}).format(Date.now()),t=!1;o.forEach((n,r)=>{let i=b.reminders[r];i?.enabled&&i.time&&i.time<=e&&i.last!==l()&&(i.last=l(),X(n,`Take a moment for yourself.|留一点时间给自己。|留一點時間給自己。`,[`canteen`,`wellbeing`,`patch`,`appointment`,`journal`][r]),t=!0)}),t&&(w(),y.querySelector(`.notification`)?.insertAdjacentHTML(`beforeend`,`<span class="notification-dot"></span>`))}w(),$(),ct(),setInterval(()=>{ct();let e=y.querySelector(`[data-patch-summary]`);e&&(e.textContent=le());let t=y.querySelector(`[data-patch-countdown]`);t&&(!M()&&C.patchStep===0?$():t.textContent=ce()),M()||y.querySelector(`.patch-art`)?.classList.add(`off`)},3e4);