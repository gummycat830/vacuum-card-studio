const sourceSheet='assets/source-sheet.png';
const fieldDefs=[['suction','吸力'],['runtime','地刷常用档续航'],['high','地刷最高档续航'],['anti','防缠方案'],['filter','过滤配置'],['light','显尘功能'],['weight','主机重量'],['roller','自清洁'],['bin','尘宝容量 / 免倒尘']];
const products=[
 {brand:'追觅',model:'Z20 Station 航锋版',price:'¥2499'}, {brand:'戴森',model:'V15',price:'¥3479'}, {brand:'友望',model:'扫地曾',price:'¥2499'}, {brand:'戴森',model:'V12 Fluffy',price:'¥2899'}, {brand:'友望',model:'金箍棒',price:'¥1599'}, {brand:'Shark 鲨鱼客',model:'L5T1',price:'¥1699'}, {brand:'追觅',model:'X3',price:'¥1599'}, {brand:'追觅',model:'Z30S 旋锋版',price:'¥3899'}, {brand:'石头',model:'正负0 XJC-G040',price:'¥1580'}, {brand:'石头',model:'H50 Ultra',price:'¥1772'},
 {brand:'美的',model:'F30 Station 黑曜版',price:'¥1499'}, {brand:'戴森',model:'PencilVac 绿宛版',price:'¥3699'}, {brand:'友望',model:'大橘Pro',price:'¥848'}, {brand:'戴森',model:'V10 Optic 基础版',price:'¥4499'}, {brand:'友望',model:'V400 Ultra 零锂版',price:'¥1999'}, {brand:'云鲸',model:'V50 Cube',price:'¥2899'}, {brand:'追觅',model:'Air',price:'¥1599'}, {brand:'戴森',model:'PencilVac V16',price:'¥6299'}, {brand:'戴森',model:'Air Origin',price:'¥2849'}, {brand:'追觅',model:'Z40 Station',price:'¥4099'}
].map((p,i)=>({id:'p'+i,...p,visible:true,imageUrl:'',modelSize:22,priceSize:26,imageAlign:'center',metrics:Object.fromEntries(fieldDefs.map(([k,label])=>[k,{label,value:'',color:'white',visible:true}]))}));
const fill=(i,v)=>Object.entries(v).forEach(([k,x])=>{stateSeed[i].metrics[k].value=x[0];stateSeed[i].metrics[k].color=x[1]||'white';});
const stateSeed=products;
fill(0,{suction:['230AW','orange'],runtime:['44min（持久）'],high:['10min（超强）'],anti:['主动割毛齿刃'],filter:['5重过滤'],light:['侧边绿光','red'],weight:['1.83kg'],roller:['无','red'],bin:['3L / 最长100天']});
fill(1,{suction:['230AW','orange'],runtime:['60min（节能）'],high:['5min（强效）'],anti:['常规地刷'],filter:['整机5重过滤'],light:['90°单边绿光'],weight:['1.93kg'],roller:['无','red'],bin:['无尘袋','red']});
fill(2,{suction:['480AW','green'],runtime:['75min'],high:['12min'],anti:['0缠扫振地刷','green'],filter:['12重过滤 / H13 HEPA'],light:['150°居中绿光','green'],weight:['2.2kg'],roller:['海帕滤网自清洁','green'],bin:['3L / 最长100天']});
fill(3,{suction:['140AW','orange'],runtime:['40min（节能）'],high:['5min（强效）','red'],anti:['常规地刷'],filter:['整机HEPA过滤'],light:['侧边绿光（激光）','red'],weight:['1.5kg 主机'],roller:['无','red'],bin:['无尘袋','red']});
fill(4,{suction:['120AW','orange'],runtime:['45±5min（标准）'],high:['16±2min（强力）'],anti:['0缠扫振地刷','green'],filter:['9重过滤 / 10级海帕'],light:['150°居中绿光'],weight:['1.08kg'],roller:['地刷+海帕滤网双重自清洁','green'],bin:['1.5L / 最长90天']});
fill(5,{suction:['75AW','orange'],runtime:['40min'],high:['15min'],anti:['PowerFins软胶条防缠'],filter:['8重过滤'],light:['后置LED探灯'],weight:['0.91kg 主机'],roller:['无','red'],bin:['1L / 约15-30天']});
fill(6,{suction:['230AW','orange'],runtime:['70min（持久）'],high:['12min（强劲）'],anti:['主动割毛齿刃'],filter:['5重过滤'],light:['侧边绿光','red'],weight:['1.5kg'],roller:['无','red'],bin:['3L / 最长100天']});
fill(7,{suction:['285AW','orange'],runtime:['58min（持久）'],high:['14min（超强）'],anti:['主动割毛齿刃'],filter:['5重过滤'],light:['侧边绿光','red'],weight:['1.88kg'],roller:['无','red'],bin:['3L / 最长100天']});
fill(8,{suction:['230AW','orange'],runtime:['57min（标准）'],high:['15min'],anti:['主动割毛齿刃'],filter:['5重过滤'],light:['侧边绿光','red'],weight:['0.79kg 主机'],roller:['无','red'],bin:['无尘袋','red']});
fill(9,{suction:['120AW','orange'],runtime:['60min（持久）'],high:['11min（超强）'],anti:['主动割毛齿刃'],filter:['5重过滤'],light:['侧边绿光','red'],weight:['0.79kg 主机'],roller:['无','red'],bin:['无尘袋','red']});
fill(10,{suction:['260AW','orange'],runtime:['单电池最长30min'],high:['单电池15min'],anti:['地刷内置刀片 / 主动割毛'],filter:['10重过滤'],light:['双眉广角绿幕显尘'],weight:['1.8kg'],roller:['无','red'],bin:['3L / 最长100天']});
fill(11,{suction:['55AW','orange'],runtime:['30min（节能）'],high:['10min（强效）'],anti:['四链万向地刷防缠'],filter:['整机过滤'],light:['双向绿光显尘'],weight:['0.82kg'],roller:['无','red'],bin:['无尘袋','red']});
fill(12,{suction:['170AW','orange'],runtime:['40min（标准）'],high:['10min（超强）'],anti:['双吸口防缠地刷'],filter:['5重过滤 / 10级HEPA'],light:['110°居中绿光','green'],weight:['1.7kg'],roller:['滤网刮环自清洁','green'],bin:['2L / 最长60天']});
fill(13,{suction:['170AW','orange'],runtime:['30min'],high:['5~6min','red'],anti:['常规滚刷'],filter:['密封过滤 + 双HEPA'],light:['Optic绿光显尘'],weight:['1.65kg'],roller:['无','red'],bin:['2.5L / 最长60天']});
fill(14,{suction:['280AW','orange'],runtime:['55min（标准）'],high:['10min（超强）'],anti:['地刷全梳防缠 / 全链路防缠'],filter:['11重过滤 / H13 HEPA'],light:['110°居中绿光','green'],weight:['1.79kg'],roller:['滤网刮环自清洁','green'],bin:['2.5L / 最长90天']});
fill(15,{suction:['210AW','orange'],runtime:['55min'],high:['12min'],anti:['地刷正反转解缠'],filter:['双HEPA过滤'],light:['145°绿光显尘'],weight:['约1.4kg'],roller:['滤网刮环'],bin:['3L / 最长100天']});
fill(16,{suction:['100AW','orange'],runtime:['25min（低档）'],high:['8min（高档）'],anti:['双滚地刷 + 主动割毛'],filter:['HEPA过滤'],light:['无绿光','red'],weight:['1.1kg 手持主机'],roller:['无','red'],bin:['无尘袋','red']});
fill(17,{suction:['55AW','orange'],runtime:['30min（节能）'],high:['10min（强效）'],anti:['四链万向地刷防缠'],filter:['整机HEPA过滤'],light:['90°居中绿光'],weight:['0.92kg'],roller:['无','red'],bin:['无尘袋','red']});
fill(18,{suction:['55AW','orange'],runtime:['30min（节能）'],high:['10min（强效）'],anti:['四链万向地刷防缠'],filter:['整机HEPA过滤'],light:['90°居中绿光'],weight:['0.92kg'],roller:['无','red'],bin:['无尘袋','red']});
fill(19,{suction:['310AW','orange'],runtime:['59min（节能）'],high:['10min（强效）'],anti:['双滚地刷 + 主动割毛'],filter:['整机HEPA过滤'],light:['双眉角绿光'],weight:['1.79kg'],roller:['滤网刮环自清洁','green'],bin:['3L / 最长100天']});
products[0].metrics.suction.value='230AW';products[1].metrics.suction.value='230AW';products[2].metrics.suction.value='480AW';products[3].metrics.suction.value='140AW';products[4].metrics.suction.value='120AW';products[5].metrics.suction.value='75AW';products[6].metrics.suction.value='230AW';products[7].metrics.suction.value='285AW';products[8].metrics.suction.value='230AW';products[9].metrics.suction.value='120AW';
let state={products,visibleFields:fieldDefs.map(x=>x[0]),cardWidth:330,priceAlign:'center',imageAlign:'center',gridColumns:'auto',brand:'全部'};let editingId=null;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function load(){try{const s=JSON.parse(localStorage.getItem('vacuum-phase1-v2'));if(s){state={...state,...s};state.products=products.map((p,i)=>({...p,...(s.products?.[i]||{}),metrics:{...p.metrics,...(s.products?.[i]?.metrics||{})}}));}}catch(e){}applySettings();}
function save(){localStorage.setItem('vacuum-phase1-v2',JSON.stringify(state));$('#savedState').textContent='已保存到本浏览器';}
function sheetStyle(i){const col=i%10,row=i<10?0:1;return `--sheet-x:${col*11.1}%;--sheet-y:${row*100}%;`}
function brands(){return ['全部',...new Set(state.products.map(p=>p.brand))]}
function renderBrands(){const list=brands();$('#brandFilters').innerHTML=list.map(b=>`<button class="chip ${state.brand===b?'active':''}" data-brand="${b}">${b}</button>`).join('');$$('[data-brand]').forEach(b=>b.onclick=()=>{state.brand=b.dataset.brand;renderBrands();render();});}
function applySettings(){document.documentElement.style.setProperty('--card-width',state.cardWidth+'px');document.documentElement.style.setProperty('--price-align',state.priceAlign);document.documentElement.style.setProperty('--image-align',state.imageAlign);$('#cardWidth').value=state.cardWidth;$('#cardWidthValue').textContent=state.cardWidth+'px';$('#priceAlign').value=state.priceAlign;$('#imageAlign').value=state.imageAlign;$('#gridColumns').value=state.gridColumns;$('#cardsGrid').className='cards-grid'+(state.gridColumns==='auto'?'':' fixed-'+state.gridColumns);}
function renderFieldControls(){const order=state.visibleFields.concat(fieldDefs.map(x=>x[0]).filter(k=>!state.visibleFields.includes(k)));$('#fieldControls').innerHTML=`<div class="field-control"><input type="checkbox" id="allFields" ${state.visibleFields.length===fieldDefs.length?'checked':''}><span>全部参数维度</span><span></span><span></span></div>`+order.map((k,i)=>{const label=fieldDefs.find(x=>x[0]===k)[1],on=state.visibleFields.includes(k);return `<div class="field-control"><input type="checkbox" data-field="${k}" ${on?'checked':''}><span>${label}</span><button class="move-btn" data-move="up" data-key="${k}" ${i===0?'disabled':''}>↑</button><button class="move-btn" data-move="down" data-key="${k}" ${i===order.length-1?'disabled':''}>↓</button></div>`}).join('');$('#allFields').onchange=e=>{state.visibleFields=e.target.checked?fieldDefs.map(x=>x[0]):[];save();renderFieldControls();render();};$$('[data-field]').forEach(el=>el.onchange=()=>{state.visibleFields=el.checked?[...state.visibleFields,el.dataset.field]:state.visibleFields.filter(k=>k!==el.dataset.field);save();renderFieldControls();render();});$$('[data-move]').forEach(el=>el.onclick=()=>{const i=order.indexOf(el.dataset.key),j=el.dataset.move==='up'?i-1:i+1;[order[i],order[j]]=[order[j],order[i]];state.visibleFields=order.filter(k=>state.visibleFields.includes(k));save();renderFieldControls();render();});}
function cardHTML(p,i){const q=$('#searchInput').value.trim().toLowerCase();const data=state.visibleFields.map(k=>{const d=p.metrics[k];return d?.visible?`<div class="metric"><span class="label">${d.label}</span><span class="value ${d.color}">${d.value}</span></div>`:''}).join('');return `<article class="product-card" data-index="${i}"><div class="card-head"><div class="card-brand">${p.brand}</div><div class="card-model" style="font-size:${p.modelSize}px">${p.model}</div><div class="hero-row"><div class="product-art" style="${sheetStyle(i)}"></div><div class="price-box" style="font-size:${p.priceSize}px"><div class="price-label">参考价格</div><div class="price">${p.price}</div></div></div></div><div class="card-body"><div class="section"><div class="section-title">▏吸力与地刷续航</div>${data}</div></div><div class="card-footer"><button class="small-btn" data-copy="${i}">复制文字</button><button class="small-btn" data-edit="${i}">编辑卡片</button></div></article>`}
function render(){const q=$('#searchInput').value.trim().toLowerCase();const list=state.products.map((p,i)=>({p,i})).filter(({p})=>p.visible&&(state.brand==='全部'||p.brand===state.brand)&&(!q||JSON.stringify(p).toLowerCase().includes(q)));$('#cardsGrid').innerHTML=list.map(x=>cardHTML(x.p,x.i)).join('');$('#resultCount').textContent=list.length;$$('[data-copy]').forEach(b=>b.onclick=()=>copyText(state.products[+b.dataset.copy]));$$('[data-edit]').forEach(b=>b.onclick=()=>openEdit(+b.dataset.edit));}
function copyText(p){navigator.clipboard?.writeText([`${p.brand}｜${p.model}｜${p.price}`,...state.visibleFields.map(k=>`${p.metrics[k].label}：${p.metrics[k].value}`)].join('\n'));}
function renderProductControls(){const box=$('#productControls');box.innerHTML=state.products.map((p,i)=>`<div class="manage-product"><input type="checkbox" ${p.visible?'checked':''} data-visible="${i}"><span>${p.brand} · ${p.model}<small>${p.price}</small></span><button data-remove="${i}">隐藏</button></div>`).join('');$$('[data-visible]').forEach(el=>el.onchange=()=>{state.products[+el.dataset.visible].visible=el.checked;save();render();});$$('[data-remove]').forEach(el=>el.onclick=()=>{state.products[+el.dataset.remove].visible=false;save();renderProductControls();render();});}
function metricEditor(p){$('#metricEditor').innerHTML='<div class="asset-note">每一行都可以独立修改：参数维度、具体参数值、颜色和是否显示。</div>'+state.visibleFields.map(k=>{const d=p.metrics[k];return `<div class="metric-edit"><input data-label="${k}" value="${d.label}"><input data-value="${k}" value="${d.value}"><select data-color="${k}"><option value="white" ${d.color==='white'?'selected':''}>普通</option><option value="green" ${d.color==='green'?'selected':''}>绿色</option><option value="red" ${d.color==='red'?'selected':''}>红色</option><option value="orange" ${d.color==='orange'?'selected':''}>橙色</option></select><input type="checkbox" data-metric-visible="${k}" ${d.visible?'checked':''}></div>`}).join('');}
function openEdit(i){editingId=i;const p=state.products[i];$('#editBrand').value=p.brand;$('#editModel').value=p.model;$('#editPrice').value=p.price;$('#editModelSize').value=p.modelSize;$('#editPriceSize').value=p.priceSize;$('#editModelSizeValue').textContent=p.modelSize+'px';$('#editPriceSizeValue').textContent=p.priceSize+'px';$('#editImageAlign').value=p.imageAlign;metricEditor(p);$('#editModal').classList.add('open');}
function closeEdit(){$('#editModal').classList.remove('open');}
$('#searchInput').oninput=render;$('#controlBtn').onclick=()=>{$('#settingsPanel').classList.add('open');renderFieldControls();};$('#closeSettings').onclick=()=>$('#settingsPanel').classList.remove('open');$('#manageBtn').onclick=()=>{$('#managePanel').classList.add('open');renderProductControls();};$('#closeManage').onclick=()=>$('#managePanel').classList.remove('open');$('#cardWidth').oninput=e=>{state.cardWidth=+e.target.value;applySettings();save();};$('#priceAlign').onchange=e=>{state.priceAlign=e.target.value;applySettings();save();};$('#imageAlign').onchange=e=>{state.imageAlign=e.target.value;applySettings();save();};$('#gridColumns').onchange=e=>{state.gridColumns=e.target.value;applySettings();save();};$('#selectAllFields').onclick=()=>{state.visibleFields=fieldDefs.map(x=>x[0]);save();renderFieldControls();render();};$('#selectNoFields').onclick=()=>{state.visibleFields=[];save();renderFieldControls();render();};$('#copyAllBtn').onclick=()=>navigator.clipboard?.writeText(state.products.filter(p=>p.visible).map(p=>`${p.brand}｜${p.model}｜${p.price}`).join('\n'));$('#resetBtn').onclick=()=>{localStorage.removeItem('vacuum-phase1-v2');location.reload()};$('#addProductBtn').onclick=()=>{const n={id:'p'+Date.now(),brand:'待填写品牌',model:'待填写型号',price:'待填写价格',visible:true,imageUrl:'',modelSize:22,priceSize:26,imageAlign:'center',metrics:Object.fromEntries(fieldDefs.map(([k,label])=>[k,{label,value:'待核对',color:'white',visible:true}]))};state.products.push(n);save();renderBrands();render();openEdit(state.products.length-1);};$('#closeModal').onclick=closeEdit;$('#cancelEdit').onclick=closeEdit;$('#editModelSize').oninput=e=>$('#editModelSizeValue').textContent=e.target.value+'px';$('#editPriceSize').oninput=e=>$('#editPriceSizeValue').textContent=e.target.value+'px';$$('.editor-tabs button').forEach(b=>b.onclick=()=>{$$('.editor-tabs button').forEach(x=>x.classList.remove('active'));$$('.editor-pane').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(`[data-pane="${b.dataset.tab}"]`).classList.add('active');});$('#saveEdit').onclick=()=>{const p=state.products[editingId];p.brand=$('#editBrand').value;p.model=$('#editModel').value;p.price=$('#editPrice').value;p.modelSize=+$('#editModelSize').value;p.priceSize=+$('#editPriceSize').value;p.imageAlign=$('#editImageAlign').value;$$('[data-label]').forEach(el=>p.metrics[el.dataset.label].label=el.value);$$('[data-value]').forEach(el=>p.metrics[el.dataset.value].value=el.value);$$('[data-color]').forEach(el=>p.metrics[el.dataset.color].color=el.value);$$('[data-metric-visible]').forEach(el=>p.metrics[el.dataset.metricVisible].visible=el.checked);save();renderBrands();render();closeEdit();};
load();renderBrands();render();

/* Phase 1 additions: real source-sheet artwork and per-card image replacement. */
let pendingImageData='';
function cardHTML(p,i){const data=state.visibleFields.map(k=>{const d=p.metrics[k];return d?.visible?`<div class="metric"><span class="label">${d.label}</span><span class="value ${d.color}">${d.value}</span></div>`:''}).join('');const imageStyle=p.imageUrl?`background-image:url('${p.imageUrl}');background-size:contain;background-position:center;background-color:transparent`:`${sheetStyle(i)}`;return `<article class="product-card" data-index="${i}"><div class="card-head"><div class="card-brand">${p.brand}</div><div class="card-model" style="font-size:${p.modelSize}px">${p.model}</div><div class="hero-row"><div class="product-art" style="${imageStyle}"></div><div class="price-box" style="font-size:${p.priceSize}px"><div class="price-label">参考价格</div><div class="price">${p.price}</div></div></div></div><div class="card-body"><div class="section"><div class="section-title">▏吸力与地刷续航</div>${data}</div></div><div class="card-footer"><button class="small-btn" data-copy="${i}">复制文字</button><button class="small-btn" data-edit="${i}">编辑卡片</button></div></article>`}
$('#editImage').onchange=e=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{pendingImageData=reader.result;};reader.readAsDataURL(file);};
const saveEditWithImage=$('#saveEdit').onclick;$('#saveEdit').onclick=()=>{if(editingId!==null&&pendingImageData){state.products[editingId].imageUrl=pendingImageData;pendingImageData='';}saveEditWithImage();};
function cardHTML(p,i){const data=state.visibleFields.map(k=>{const d=p.metrics[k];return d?.visible?`<div class="metric"><span class="label">${d.label}</span><span class="value ${d.color}">${d.value}</span></div>`:''}).join('');const imageStyle=p.imageUrl?`background-image:url('${p.imageUrl}');background-size:contain;background-position:center;background-color:transparent`:'background-image:none;background-color:rgba(224,230,237,.55)';return `<article class="product-card" data-index="${i}"><div class="card-head"><div class="card-brand">${p.brand}</div><div class="card-model" style="font-size:${p.modelSize}px">${p.model}</div><div class="hero-row"><div class="product-art" style="${imageStyle}">${p.imageUrl?'':'透明底图待上传'}</div><div class="price-box" style="font-size:${p.priceSize}px"><div class="price-label">参考价格</div><div class="price">${p.price}</div></div></div></div><div class="card-body"><div class="section"><div class="section-title">▏吸力与地刷续航</div>${data}</div></div><div class="card-footer"><button class="small-btn" data-copy="${i}">复制文字</button><button class="small-btn" data-edit="${i}">编辑卡片</button></div></article>`}
$('#addProductBtn').onclick=()=>{const n={id:'p'+Date.now(),brand:'待填写品牌',model:'待填写型号',price:'待填写价格',visible:true,imageUrl:'',modelSize:22,priceSize:26,imageAlign:'center',metrics:Object.fromEntries(fieldDefs.map(([k,label])=>[k,{label,value:'请填写',color:'white',visible:true}]))};state.products.push(n);save();renderBrands();render();openEdit(state.products.length-1);};

/* Interaction refinement: drafts, delete, inline editing and image download. */
let editingDraft=false;
function blankProduct(){return {id:'draft-'+Date.now(),brand:'',model:'',price:'',visible:true,imageUrl:'',modelSize:22,priceSize:26,imageAlign:'center',metrics:Object.fromEntries(fieldDefs.map(([k,label])=>[k,{label,value:'',color:'white',visible:true}]))};}
function inlineText(text,type,i,k){return `<span class="inline-editable" contenteditable="${state.inlineEdit?'true':'false'}" data-inline-edit="1" data-inline-type="${type}" data-inline-index="${i}" ${k?`data-inline-key="${k}"`:''}>${text||''}</span>`;}
function cardHTML(p,i){const data=state.visibleFields.map(k=>{const d=p.metrics[k];return d?.visible?`<div class="metric"><span class="label">${inlineText(d.label,'label',i,k)}</span><span class="value ${d.color}">${inlineText(d.value,'value',i,k)}</span></div>`:''}).join('');const img=p.imageUrl?`background-image:url('${p.imageUrl}');background-size:contain;background-position:center;background-color:transparent`:'background-image:none;background-color:rgba(224,230,237,.55)';const download=p.imageUrl?`<a class="small-btn download-btn" href="${p.imageUrl}" download="${p.brand}-${p.model}-透明底图.png">下载透明图</a>`:`<button class="small-btn download-btn disabled" disabled>暂无透明图</button>`;return `<article class="product-card" data-index="${i}"><div class="card-head"><div class="card-brand">${inlineText(p.brand,'brand',i)}</div><div class="card-model" style="font-size:${p.modelSize}px">${inlineText(p.model,'model',i)}</div><div class="hero-row"><div class="product-art" style="${img}">${p.imageUrl?'':'透明底图待上传'}</div><div class="price-box" style="font-size:${p.priceSize}px"><div class="price-label">参考价格</div><div class="price">${inlineText(p.price,'price',i)}</div></div></div></div><div class="card-body"><div class="section"><div class="section-title">▏吸力与地刷续航</div>${data}</div></div><div class="card-footer"><button class="small-btn" data-copy="${i}">复制文字</button>${download}<button class="small-btn" data-edit="${i}">编辑卡片</button></div></article>`}
function render(){const q=$('#searchInput').value.trim().toLowerCase();const list=state.products.map((p,i)=>({p,i})).filter(({p})=>p.visible&&(state.brand==='全部'||p.brand===state.brand)&&(!q||JSON.stringify(p).toLowerCase().includes(q)));$('#cardsGrid').innerHTML=list.map(x=>cardHTML(x.p,x.i)).join('')+`<div class="add-card-tile" id="addCardTile"><div class="add-inner"><div class="plus">＋</div><b>新增产品卡片</b><span>先编辑，保存后才会加入列表</span></div></div>`;$('#resultCount').textContent=list.length;$('#addCardTile').onclick=startNewProduct;$$('[data-copy]').forEach(b=>b.onclick=()=>copyText(state.products[+b.dataset.copy]));$$('[data-edit]').forEach(b=>b.onclick=()=>openEdit(+b.dataset.edit));$$('[data-inline-edit]').forEach(el=>el.onblur=()=>{const p=state.products[+el.dataset.inlineIndex],type=el.dataset.inlineType,k=el.dataset.inlineKey,value=el.textContent.trim();if(type==='brand'||type==='model'||type==='price')p[type]=value;else p.metrics[k][type]=value;save();renderBrands();});}
function openEdit(i){editingDraft=false;editingId=i;pendingImageData='';const p=state.products[i];$('#editBrand').value=p.brand;$('#editModel').value=p.model;$('#editPrice').value=p.price;$('#editModelSize').value=p.modelSize;$('#editPriceSize').value=p.priceSize;$('#editModelSizeValue').textContent=p.modelSize+'px';$('#editPriceSizeValue').textContent=p.priceSize+'px';$('#editImageAlign').value=p.imageAlign;metricEditor(p);$('#deleteCard').style.display='block';$('#editModal').classList.add('open');}
function startNewProduct(){editingDraft=true;editingId=null;pendingImageData='';const p=blankProduct();$('#editBrand').value='';$('#editModel').value='';$('#editPrice').value='';$('#editModelSize').value=22;$('#editPriceSize').value=26;$('#editModelSizeValue').textContent='22px';$('#editPriceSizeValue').textContent='26px';$('#editImageAlign').value='center';metricEditor(p);$('#deleteCard').style.display='none';window.pendingDraft=p;$('#editModal').classList.add('open');}
$('#inlineEditToggle').onclick=()=>{state.inlineEdit=!state.inlineEdit;$('#inlineEditToggle').textContent=`直接编辑：${state.inlineEdit?'开':'关'}`;render();};
$('#deleteCard').onclick=()=>{if(editingDraft){closeEdit();return;}if(confirm('确定删除这张产品卡片吗？')){state.products.splice(editingId,1);save();renderBrands();render();closeEdit();}};
$('#editImage').onchange=e=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{pendingImageData=reader.result;};reader.readAsDataURL(file);};
$('#saveEdit').onclick=()=>{const p=editingDraft?window.pendingDraft:state.products[editingId];p.brand=$('#editBrand').value.trim();p.model=$('#editModel').value.trim();p.price=$('#editPrice').value.trim();p.modelSize=+$('#editModelSize').value;p.priceSize=+$('#editPriceSize').value;p.imageAlign=$('#editImageAlign').value;$$('[data-label]').forEach(el=>p.metrics[el.dataset.label].label=el.value);$$('[data-value]').forEach(el=>p.metrics[el.dataset.value].value=el.value);$$('[data-color]').forEach(el=>p.metrics[el.dataset.color].color=el.value);$$('[data-metric-visible]').forEach(el=>p.metrics[el.dataset.metricVisible].visible=el.checked);if(pendingImageData){p.imageUrl=pendingImageData;pendingImageData='';}if(!p.brand||!p.model){alert('请至少填写品牌和型号后再保存');return;}if(editingDraft)state.products.push(p);save();renderBrands();render();closeEdit();};
$('#addProductBtn').onclick=startNewProduct;
render();

{/* Final data/view separation guard.
   Product content is never part of Restore Default.  The view snapshot only
   contains order, visibility, brand filter and search text. */
const FINAL_CONTENT_KEY='vacuum-phase1-content-v3';
const FINAL_VIEW_KEY='vacuum-phase1-view-v3';
let finalResetUndo=null;
let finalResetUndoTimer=null;
const cloneFinal=o=>JSON.parse(JSON.stringify(o));
const activeIdsFinal=()=>state.products.filter(p=>!p.archived).map(p=>p.id);
const normalizedDefaultOrderFinal=()=>{
  const ids=activeIdsFinal();
  const existing=Array.isArray(state.defaultOrder)?state.defaultOrder.filter(id=>ids.includes(id)):[];
  const missing=ids.filter(id=>!existing.includes(id));
  state.defaultOrder=[...existing,...missing];
  return state.defaultOrder;
};
const saveFinal=()=>{
  const content={products:state.products,draft:state.draft||null,visibleFields:state.visibleFields,cardWidth:state.cardWidth,priceAlign:state.priceAlign,imageAlign:state.imageAlign,gridColumns:state.gridColumns,inlineEdit:!!state.inlineEdit};
  const view={order:state.order,visible:Object.fromEntries(state.products.map(p=>[p.id,!!p.visible])),brand:state.brand||'全部',query:$('#searchInput').value||''};
  localStorage.setItem(FINAL_CONTENT_KEY,JSON.stringify(content));
  localStorage.setItem(FINAL_VIEW_KEY,JSON.stringify(view));
  $('#savedState').textContent='已保存到本浏览器';
};
const hydrateFinal=()=>{
  try{
    const savedContent=JSON.parse(localStorage.getItem(FINAL_CONTENT_KEY));
    if(savedContent?.products?.length){
      state.products=savedContent.products;
      state.draft=savedContent.draft||null;
      state.visibleFields=savedContent.visibleFields||state.visibleFields;
      state.cardWidth=savedContent.cardWidth||state.cardWidth;
      state.priceAlign=savedContent.priceAlign||state.priceAlign;
      state.imageAlign=savedContent.imageAlign||state.imageAlign;
      state.gridColumns=savedContent.gridColumns||state.gridColumns;
      state.inlineEdit=!!savedContent.inlineEdit;
    }else{
      localStorage.setItem(FINAL_CONTENT_KEY,JSON.stringify({products:state.products,draft:state.draft||null,visibleFields:state.visibleFields,cardWidth:state.cardWidth,priceAlign:state.priceAlign,imageAlign:state.imageAlign,gridColumns:state.gridColumns,inlineEdit:!!state.inlineEdit}));
    }
    const savedView=JSON.parse(localStorage.getItem(FINAL_VIEW_KEY));
    const ids=activeIdsFinal();
    state.order=(savedView?.order||state.order||[]).filter(id=>ids.includes(id));
    state.order=[...state.order,...ids.filter(id=>!state.order.includes(id))];
    if(savedView?.visible)state.products.forEach(p=>{if(savedView.visible[p.id]!==undefined)p.visible=savedView.visible[p.id];});
    state.brand=savedView?.brand||state.brand||'全部';
    if($('#searchInput'))$('#searchInput').value=savedView?.query||'';
    normalizedDefaultOrderFinal();
    applySettings();
  }catch(e){console.warn('final state migration skipped',e);}
};
hydrateFinal();
save=saveFinal;
renderBrands=()=>{
  const preferred=['友望','戴森','石头','追觅'];
  const all=[...new Set(state.products.filter(p=>!p.archived).map(p=>p.brand).filter(Boolean))];
  const ordered=[...preferred.filter(b=>all.includes(b)),...all.filter(b=>!preferred.includes(b)).sort((a,b)=>a.localeCompare(b,'zh-CN'))];
  $('#brandFilters').innerHTML=['全部',...ordered].map(b=>`<button class="chip ${state.brand===b?'active':''}" data-brand="${b}">${b}</button>`).join('');
  $$('[data-brand]').forEach(b=>b.onclick=()=>{state.brand=b.dataset.brand;saveFinal();renderBrands();render();});
};
$('#resetBtn').onclick=()=>{
  if(finalResetUndo){
    state.order=[...finalResetUndo.order];
    state.products.forEach(p=>{if(finalResetUndo.visible[p.id]!==undefined)p.visible=finalResetUndo.visible[p.id];});
    state.brand=finalResetUndo.brand;
    $('#searchInput').value=finalResetUndo.query;
    finalResetUndo=null;
    clearTimeout(finalResetUndoTimer);
    $('#resetBtn').textContent='恢复默认';
    $('#undoResetBtn').hidden=true;
    saveFinal();renderBrands();render();
    return;
  }
  normalizedDefaultOrderFinal();
  finalResetUndo={order:[...state.order],visible:Object.fromEntries(state.products.map(p=>[p.id,!!p.visible])),brand:state.brand||'全部',query:$('#searchInput').value||''};
  const ids=activeIdsFinal();
  state.order=state.defaultOrder.filter(id=>ids.includes(id));
  state.order=[...state.order,...ids.filter(id=>!state.order.includes(id))];
  state.products.forEach(p=>{if(!p.archived)p.visible=true;});
  state.brand='全部';
  $('#searchInput').value='';
  $('#resetBtn').textContent='恢复默认（可撤销）';
  $('#undoResetBtn').hidden=false;
  saveFinal();renderBrands();render();
  clearTimeout(finalResetUndoTimer);
  finalResetUndoTimer=setTimeout(()=>{finalResetUndo=null;$('#undoResetBtn').hidden=true;$('#resetBtn').textContent='恢复默认';},12000);
};
$('#undoResetBtn').onclick=()=>$('#resetBtn').click();
renderBrands();render();}

function activeProducts(){const ordered=Array.isArray(state.order)?state.order.map(id=>state.products.find(p=>p.id===id)).filter(Boolean).filter(p=>!p.archived):[];const fallback=state.products.filter(p=>!p.archived);return ordered.length?ordered:fallback;}
function renderBrands(){const preferred=['友望','戴森','石头','追觅'];const all=[...new Set(state.products.filter(p=>!p.archived).map(p=>p.brand))];const ordered=[...preferred.filter(b=>all.includes(b)),...all.filter(b=>!preferred.includes(b)).sort((a,b)=>a.localeCompare(b,'zh-CN'))];$('#brandFilters').innerHTML=['全部',...ordered].map(b=>`<button class="chip ${state.brand===b?'active':''}" data-brand="${b}">${b}</button>`).join('');$$('[data-brand]').forEach(b=>b.onclick=()=>{state.brand=b.dataset.brand;renderBrands();render();});}
renderBrands();render();

/* Safe reset patch: never allow an empty default order to blank the board. */
const activeIdsSafe=()=>state.products.filter(p=>!p.archived).map(p=>p.id);
const validDefault=()=>{const ids=activeIdsSafe();if(!Array.isArray(state.defaultOrder)||state.defaultOrder.filter(id=>ids.includes(id)).length===0)state.defaultOrder=[...ids];if(!Array.isArray(state.order)||state.order.filter(id=>ids.includes(id)).length===0)state.order=[...state.defaultOrder.filter(id=>ids.includes(id))];if(state.order.length===0)state.order=[...ids];};
validDefault();
let resetSnapshotSafe=null;let resetTimerSafe=null;
$('#resetBtn').onclick=()=>{validDefault();resetSnapshotSafe={order:[...state.order],visible:Object.fromEntries(state.products.map(p=>[p.id,p.visible])),brand:state.brand||'全部',query:$('#searchInput').value};const ids=activeIdsSafe();const base=state.defaultOrder.filter(id=>ids.includes(id));state.order=base.length?base:[...ids];state.products.forEach(p=>p.visible=!p.archived);state.brand='全部';$('#searchInput').value='';$('#undoResetBtn').hidden=false;save();render();clearTimeout(resetTimerSafe);resetTimerSafe=setTimeout(()=>{resetSnapshotSafe=null;$('#undoResetBtn').hidden=true;},12000);};
$('#undoResetBtn').onclick=()=>{if(!resetSnapshotSafe)return;state.order=resetSnapshotSafe.order.filter(id=>state.products.some(p=>p.id===id&&!p.archived));if(!state.order.length)state.order=activeIdsSafe();state.products.forEach(p=>{if(resetSnapshotSafe.visible[p.id]!==undefined)p.visible=resetSnapshotSafe.visible[p.id];});state.brand=resetSnapshotSafe.brand;$('#searchInput').value=resetSnapshotSafe.query;resetSnapshotSafe=null;$('#undoResetBtn').hidden=true;clearTimeout(resetTimerSafe);save();render();};
render();
state.defaultOrder=Array.isArray(state.defaultOrder)?state.defaultOrder:[...state.order];
$('#saveEdit').onclick=()=>{const p=editingDraft?readFormInto(window.pendingDraft||blankProduct()):readFormInto(state.products[editingId]);if(!p.brand||!p.model){alert('请至少填写品牌和型号后再发布');return;}if(editingDraft){p.id='p'+Date.now();p.archived=false;state.products.push(p);state.order.push(p.id);state.defaultOrder.push(p.id);state.draft=null;editingDraft=false;}save();renderBrands();render();closeEdit();};
$('#resetBtn').onclick=()=>{if(resetUndoSnapshot){state.order=resetUndoSnapshot.order;state.products.forEach(p=>p.visible=resetUndoSnapshot.visible[p.id]??p.visible);state.brand=resetUndoSnapshot.brand;$('#searchInput').value=resetUndoSnapshot.query;resetUndoSnapshot=null;$('#resetBtn').textContent='恢复默认';clearTimeout(resetUndoTimer);save();render();return;}resetUndoSnapshot={order:[...state.order],visible:Object.fromEntries(state.products.map(p=>[p.id,p.visible])),brand:state.brand,query:$('#searchInput').value};state.order=state.defaultOrder.filter(id=>state.products.some(p=>p.id===id&&!p.archived));state.products.forEach(p=>p.visible=!p.archived);state.brand='全部';$('#searchInput').value='';$('#resetBtn').textContent='撤销恢复默认';save();render();resetUndoTimer=setTimeout(()=>{resetUndoSnapshot=null;$('#resetBtn').textContent='恢复默认';},8000);};
render();

/* Final phase-1 behavior: persisted drafts, drag ordering, safe reset and autosave. */
state.order=Array.isArray(state.order)?state.order:state.products.map(p=>p.id);state.archived=state.archived||[];state.draft=state.draft||null;state.inlineEdit=!!state.inlineEdit;
const activeProductsLegacy=()=>state.order.map(id=>state.products.find(p=>p.id===id)).filter(Boolean).filter(p=>!p.archived);
function readFormInto(p){p.brand=$('#editBrand').value.trim();p.model=$('#editModel').value.trim();p.price=$('#editPrice').value.trim();p.modelSize=+$('#editModelSize').value;p.priceSize=+$('#editPriceSize').value;p.imageAlign=$('#editImageAlign').value;$$('[data-label]').forEach(el=>p.metrics[el.dataset.label].label=el.value);$$('[data-value]').forEach(el=>p.metrics[el.dataset.value].value=el.value);$$('[data-color]').forEach(el=>p.metrics[el.dataset.color].color=el.value);$$('[data-metric-visible]').forEach(el=>p.metrics[el.dataset.metricVisible].visible=el.checked);if(pendingImageData){p.imageUrl=pendingImageData;pendingImageData='';}return p;}
function saveDraftNow(){if(!editingDraft)return;state.draft=readFormInto(window.pendingDraft||blankProduct());save();$('#savedState').textContent='草稿已自动保存';}
function cardHTML(p,i){const data=state.visibleFields.map(k=>{const d=p.metrics[k];return d?.visible?`<div class="metric"><span class="label">${inlineText(d.label,'label',i,k)}</span><span class="value ${d.color}">${inlineText(d.value,'value',i,k)}</span></div>`:''}).join('');const img=p.imageUrl?`background-image:url('${p.imageUrl}');background-size:contain;background-position:center;background-color:transparent`:'background-image:none;background-color:rgba(224,230,237,.55)';const download=p.imageUrl?`<a class="small-btn download-btn" href="${p.imageUrl}" download="${p.brand}-${p.model}-透明底图.png">下载透明图</a>`:`<button class="small-btn download-btn disabled" disabled>暂无透明图</button>`;return `<article class="product-card" draggable="true" data-drag-id="${p.id}" data-index="${i}"><div class="card-head"><span class="drag-handle">⠿</span><div class="card-brand">${inlineText(p.brand,'brand',i)}</div><div class="card-model" style="font-size:${p.modelSize}px">${inlineText(p.model,'model',i)}</div><div class="hero-row"><div class="product-art" style="${img}">${p.imageUrl?'':'透明底图待上传'}</div><div class="price-box" style="font-size:${p.priceSize}px"><div class="price-label">参考价格</div><div class="price">${inlineText(p.price,'price',i)}</div></div></div></div><div class="card-body"><div class="section"><div class="section-title">▏吸力与地刷续航</div>${data}</div></div><div class="card-footer"><button class="small-btn" data-copy="${i}">复制文字</button>${download}<button class="small-btn" data-edit="${i}">编辑卡片</button></div></article>`}
function bindDrag(){let dragged=null;$$('[data-drag-id]').forEach(card=>{card.ondragstart=()=>{dragged=card.dataset.dragId;card.classList.add('dragging')};card.ondragend=()=>card.classList.remove('dragging');card.ondragover=e=>e.preventDefault();card.ondrop=e=>{e.preventDefault();const target=card.dataset.dragId;if(!dragged||dragged===target)return;const a=state.order.indexOf(dragged),b=state.order.indexOf(target);state.order.splice(a,1);state.order.splice(b,0,dragged);save();render();}})}
function render(){const q=$('#searchInput').value.trim().toLowerCase();const list=activeProducts().map(p=>({p,i:state.products.indexOf(p)})).filter(({p})=>p.visible&&(state.brand==='全部'||p.brand===state.brand)&&(!q||JSON.stringify(p).toLowerCase().includes(q)));$('#cardsGrid').innerHTML=list.map(x=>cardHTML(x.p,x.i)).join('')+`<div class="add-card-tile" id="addCardTile"><div class="add-inner"><div class="plus">＋</div><b>新增产品卡片</b><span>草稿自动保存，发布后才加入列表</span></div></div>`;$('#resultCount').textContent=list.length;$('#addCardTile').onclick=startNewProduct;$$('[data-copy]').forEach(b=>b.onclick=()=>copyText(state.products[+b.dataset.copy]));$$('[data-edit]').forEach(b=>b.onclick=()=>openEdit(+b.dataset.edit));$$('[data-inline-edit]').forEach(el=>el.onblur=()=>{const p=state.products[+el.dataset.inlineIndex],type=el.dataset.inlineType,k=el.dataset.inlineKey,value=el.textContent.trim();if(type==='brand'||type==='model'||type==='price')p[type]=value;else p.metrics[k][type]=value;save();renderBrands();});bindDrag();}
function startNewProduct(){editingDraft=true;editingId=null;pendingImageData='';const p=state.draft||blankProduct();window.pendingDraft=structuredClone(p);$('#editBrand').value=p.brand;$('#editModel').value=p.model;$('#editPrice').value=p.price;$('#editModelSize').value=p.modelSize;$('#editPriceSize').value=p.priceSize;$('#editModelSizeValue').textContent=p.modelSize+'px';$('#editPriceSizeValue').textContent=p.priceSize+'px';$('#editImageAlign').value=p.imageAlign;metricEditor(p);$('#deleteCard').style.display='none';$('#editModal').classList.add('open');}
function openEdit(i){editingDraft=false;editingId=i;pendingImageData='';const p=state.products[i];$('#editBrand').value=p.brand;$('#editModel').value=p.model;$('#editPrice').value=p.price;$('#editModelSize').value=p.modelSize;$('#editPriceSize').value=p.priceSize;$('#editModelSizeValue').textContent=p.modelSize+'px';$('#editPriceSizeValue').textContent=p.priceSize+'px';$('#editImageAlign').value=p.imageAlign;metricEditor(p);$('#deleteCard').style.display='block';$('#editModal').classList.add('open');}
$('#addProductBtn').onclick=startNewProduct;$('#addCardTile').onclick=startNewProduct;$('#saveDraftBtn').onclick=()=>{saveDraftNow();$('#savedState').textContent='草稿已保存';};$('#editBrand').oninput=saveDraftNow;$('#editModel').oninput=saveDraftNow;$('#editPrice').oninput=saveDraftNow;$('#metricEditor').oninput=saveDraftNow;$('#editModelSize').oninput=()=>{saveDraftNow();$('#editModelSizeValue').textContent=$('#editModelSize').value+'px';};$('#editPriceSize').oninput=()=>{saveDraftNow();$('#editPriceSizeValue').textContent=$('#editPriceSize').value+'px';};
$('#saveEdit').onclick=()=>{const p=editingDraft?readFormInto(window.pendingDraft||blankProduct()):readFormInto(state.products[editingId]);if(!p.brand||!p.model){alert('请至少填写品牌和型号后再发布');return;}if(editingDraft){p.id='p'+Date.now();p.archived=false;state.products.push(p);state.order.push(p.id);state.draft=null;editingDraft=false;}save();renderBrands();render();closeEdit();};$('#cancelEdit').onclick=()=>{if(editingDraft)saveDraftNow();closeEdit();};$('#deleteCard').onclick=()=>{if(editingDraft){state.draft=null;save();closeEdit();return;}if(confirm('确定删除这张产品卡片吗？删除后会进入回收站。')){state.products[editingId].archived=true;state.products[editingId].visible=false;save();renderBrands();render();closeEdit();}};
let resetUndoSnapshot=null;let resetUndoTimer=null;$('#resetBtn').onclick=()=>{if(resetUndoSnapshot){state.order=resetUndoSnapshot.order;state.products.forEach(p=>p.visible=resetUndoSnapshot.visible[p.id]??p.visible);state.brand=resetUndoSnapshot.brand;$('#searchInput').value=resetUndoSnapshot.query;resetUndoSnapshot=null;$('#resetBtn').textContent='恢复默认';clearTimeout(resetUndoTimer);save();render();return;}resetUndoSnapshot={order:[...state.order],visible:Object.fromEntries(state.products.map(p=>[p.id,p.visible])),brand:state.brand,query:$('#searchInput').value};state.order=activeProducts().map(p=>p.id);state.products.forEach(p=>p.visible=!p.archived);state.brand='全部';$('#searchInput').value='';$('#resetBtn').textContent='撤销恢复默认';save();render();resetUndoTimer=setTimeout(()=>{resetUndoSnapshot=null;$('#resetBtn').textContent='恢复默认';},8000);};
render();

/* Authoritative final guard: Restore Default changes view state only. */
{
const contentKey='vacuum-phase1-content-v4', viewKey='vacuum-phase1-view-v4';
let undoView=null, undoViewTimer=null;
const activeIds=()=>state.products.filter(p=>!p.archived).map(p=>p.id);
const defaultIds=()=>{const ids=activeIds(),old=Array.isArray(state.defaultOrder)?state.defaultOrder.filter(id=>ids.includes(id)):[],missing=ids.filter(id=>!old.includes(id));state.defaultOrder=[...old,...missing];return state.defaultOrder;};
const persist=()=>{localStorage.setItem(contentKey,JSON.stringify({products:state.products,draft:state.draft||null,visibleFields:state.visibleFields,cardWidth:state.cardWidth,priceAlign:state.priceAlign,imageAlign:state.imageAlign,gridColumns:state.gridColumns,inlineEdit:!!state.inlineEdit}));localStorage.setItem(viewKey,JSON.stringify({order:state.order,visible:Object.fromEntries(state.products.map(p=>[p.id,!!p.visible])),brand:state.brand||'全部',query:$('#searchInput').value||''}));$('#savedState').textContent='已保存到本浏览器';};
try{
  const c=JSON.parse(localStorage.getItem(contentKey));
  if(c?.products?.length){state.products=c.products;state.draft=c.draft||null;state.visibleFields=c.visibleFields||state.visibleFields;state.cardWidth=c.cardWidth||state.cardWidth;state.priceAlign=c.priceAlign||state.priceAlign;state.imageAlign=c.imageAlign||state.imageAlign;state.gridColumns=c.gridColumns||state.gridColumns;state.inlineEdit=!!c.inlineEdit;}
  else persist();
  const v=JSON.parse(localStorage.getItem(viewKey)),ids=activeIds();
  state.order=[...(v?.order||state.order||[]).filter(id=>ids.includes(id)),...ids.filter(id=>!(v?.order||state.order||[]).includes(id))];
  if(v?.visible)state.products.forEach(p=>{if(v.visible[p.id]!==undefined)p.visible=v.visible[p.id];});
  state.brand=v?.brand||state.brand||'全部';$('#searchInput').value=v?.query||'';defaultIds();applySettings();
}catch(e){console.warn('state migration skipped',e);}
save=persist;
renderBrands=()=>{const preferred=['友望','戴森','石头','追觅'],all=[...new Set(state.products.filter(p=>!p.archived).map(p=>p.brand).filter(Boolean))],ordered=[...preferred.filter(b=>all.includes(b)),...all.filter(b=>!preferred.includes(b)).sort((a,b)=>a.localeCompare(b,'zh-CN'))];$('#brandFilters').innerHTML=['全部',...ordered].map(b=>`<button class="chip ${state.brand===b?'active':''}" data-brand="${b}">${b}</button>`).join('');$$('[data-brand]').forEach(b=>b.onclick=()=>{state.brand=b.dataset.brand;persist();renderBrands();render();});};
$('#resetBtn').onclick=()=>{if(undoView){state.order=[...undoView.order];state.products.forEach(p=>{if(undoView.visible[p.id]!==undefined)p.visible=undoView.visible[p.id];});state.brand=undoView.brand;$('#searchInput').value=undoView.query;undoView=null;clearTimeout(undoViewTimer);$('#undoResetBtn').hidden=true;$('#resetBtn').textContent='恢复默认';persist();renderBrands();render();return;}defaultIds();const ids=activeIds();undoView={order:[...state.order],visible:Object.fromEntries(state.products.map(p=>[p.id,!!p.visible])),brand:state.brand||'全部',query:$('#searchInput').value||''};state.order=state.defaultOrder.filter(id=>ids.includes(id));state.order=[...state.order,...ids.filter(id=>!state.order.includes(id))];state.products.forEach(p=>{if(!p.archived)p.visible=true;});state.brand='全部';$('#searchInput').value='';$('#undoResetBtn').hidden=false;$('#resetBtn').textContent='恢复默认（可撤销）';persist();renderBrands();render();clearTimeout(undoViewTimer);undoViewTimer=setTimeout(()=>{undoView=null;$('#undoResetBtn').hidden=true;$('#resetBtn').textContent='恢复默认';},12000);};
$('#undoResetBtn').onclick=()=>$('#resetBtn').click();
renderBrands();render();
}

/* Hosted snapshot loader. Local editing remains available; published pages
   replace the seed catalog with the exported latest dataset. */
if(location.protocol==='http:'||location.protocol==='https:'){
  const loadPublishedCatalog=async()=>{
    if(!location.hostname.endsWith('github.io')){
      const r=await fetch('/api/catalog',{cache:'no-store'});return r.ok?r.json():null;
    }
    const manifestResponse=await fetch('latest-data-manifest.json',{cache:'no-store'});
    if(manifestResponse.ok){
      const manifest=await manifestResponse.json();
      const parts=await Promise.all(manifest.parts.map(name=>fetch(name,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('catalog chunk unavailable');return r.text();})));
      return JSON.parse(parts.join(''));
    }
    const r=await fetch('latest-data.json',{cache:'no-store'});return r.ok?r.json():null;
  };
  loadPublishedCatalog().then(data=>{
    if(!data?.products?.length)return;
    state.products=data.products;
    if(Array.isArray(data.masterFields)&&data.masterFields.length)fieldDefs.splice(0,fieldDefs.length,...data.masterFields);
    if(data.settings){Object.assign(state,data.settings);}
    if(data.view){state.order=data.view.order||state.products.map(p=>p.id);state.brand=data.view.brand||'全部';if($('#searchInput'))$('#searchInput').value=data.view.query||'';if(data.view.visible)state.products.forEach(p=>{if(data.view.visible[p.id]!==undefined)p.visible=data.view.visible[p.id];});}
    state.products.forEach(p=>{p.archived=!!p.archived;p.metrics=p.metrics||{};fieldDefs.forEach(([key,label])=>{p.metrics[key]=p.metrics[key]||{label,value:'',color:'white',visible:true};p.metrics[key].label=label;});});
    applySettings();renderBrands();renderFieldControls();render();
  }).catch(()=>{});
}

/* Export the complete current browser dataset for online migration. */
{
  $('#exportDataBtn').onclick=()=>{
    save();
    const view=JSON.parse(localStorage.getItem('vacuum-phase1-view-v4')||'{}');
    const payload={schema:'vacuum-card-studio-export-v1',exportedAt:new Date().toISOString(),products:state.products,masterFields:fieldDefs,settings:{visibleFields:state.visibleFields,cardWidth:state.cardWidth,priceAlign:state.priceAlign,imageAlign:state.imageAlign,gridColumns:state.gridColumns},view:{...view,order:state.order,visible:Object.fromEntries(state.products.map(p=>[p.id,!!p.visible])),brand:state.brand||'全部',query:$('#searchInput').value||''}};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`吸尘器参数卡片台-最新版-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    $('#savedState').textContent='最新版数据已导出';
  };
}

/* Master dimensions + single-card PNG export. */
{
const masterFields=()=>fieldDefs;
const masterKey='vacuum-phase1-master-v1';
try{const savedMaster=JSON.parse(localStorage.getItem(masterKey));if(Array.isArray(savedMaster)&&savedMaster.length){fieldDefs.splice(0,fieldDefs.length,...savedMaster);}}catch(e){console.warn('master migration skipped',e);}
const ensureMetric=(p,key,label)=>{p.metrics=p.metrics||{};p.metrics[key]=p.metrics[key]||{label,value:'',color:'white',visible:true};p.metrics[key].label=label;return p.metrics[key];};
fieldDefs.forEach(([key,label])=>state.products.forEach(p=>ensureMetric(p,key,label)));
const persistMaster=()=>{localStorage.setItem(masterKey,JSON.stringify(fieldDefs));save();renderFieldControls();render();};
renderFieldControls=()=>{
  const rows=masterFields().map(([key,label],i)=>{
    const on=state.visibleFields.includes(key);
    return `<div class="field-control master-field-row"><input type="checkbox" data-master-visible="${key}" ${on?'checked':''}><input class="master-label-input" data-master-label="${key}" value="${label.replace(/"/g,'&quot;')}"><button class="move-btn" data-master-move="up" data-master-key="${key}" ${i===0?'disabled':''}>↑</button><button class="move-btn" data-master-move="down" data-master-key="${key}" ${i===masterFields().length-1?'disabled':''}>↓</button><button class="master-delete" data-master-delete="${key}">删</button></div>`;
  }).join('');
  $('#fieldControls').innerHTML=`<div class="field-control master-field-head"><span>显示</span><span>维度名称</span><span>顺序</span><span></span><span></span></div>${rows}<button class="add-master-field" id="addMasterField">＋ 添加母版维度</button>`;
  $$('[data-master-label]').forEach(el=>el.onchange=()=>{const key=el.dataset.masterLabel,def=fieldDefs.find(x=>x[0]===key);if(!def)return;def[1]=el.value.trim()||'未命名维度';state.products.forEach(p=>ensureMetric(p,key,def[1]));persistMaster();});
  $$('[data-master-visible]').forEach(el=>el.onchange=()=>{state.visibleFields=el.checked?[...state.visibleFields,el.dataset.masterVisible]:state.visibleFields.filter(k=>k!==el.dataset.masterVisible);persistMaster();});
  $$('[data-master-move]').forEach(el=>el.onclick=()=>{const key=el.dataset.masterKey,i=fieldDefs.findIndex(x=>x[0]===key),j=el.dataset.masterMove==='up'?i-1:i+1;if(i<0||j<0||j>=fieldDefs.length)return;[fieldDefs[i],fieldDefs[j]]=[fieldDefs[j],fieldDefs[i]];const visible=new Set(state.visibleFields);state.visibleFields=fieldDefs.map(x=>x[0]).filter(k=>visible.has(k));persistMaster();});
  $$('[data-master-delete]').forEach(el=>el.onclick=()=>{if(fieldDefs.length<=1){alert('至少保留一个参数维度');return;}const key=el.dataset.masterDelete;if(!confirm('删除这个母版维度后，所有卡片都会移除这一行参数，确定继续吗？'))return;const i=fieldDefs.findIndex(x=>x[0]===key);if(i>=0)fieldDefs.splice(i,1);state.visibleFields=state.visibleFields.filter(k=>k!==key);state.products.forEach(p=>{if(p.metrics)delete p.metrics[key];});persistMaster();});
  $('#addMasterField').onclick=()=>{const key='custom_'+Date.now(),label='新参数维度';fieldDefs.push([key,label]);state.visibleFields.push(key);state.products.forEach(p=>ensureMetric(p,key,label));localStorage.setItem(masterKey,JSON.stringify(fieldDefs));save();renderFieldControls();render();requestAnimationFrame(()=>{const input=document.querySelector(`[data-master-label="${key}"]`);input?.focus();input?.select();});};
};
const inlineExportStyles=(source,target)=>{if(!source||!target)return;const cs=getComputedStyle(source);let css='';for(const k of cs)css+=`${k}:${cs.getPropertyValue(k)};`;target.setAttribute('style',css);[...source.children].forEach((child,i)=>{if(target.children[i])inlineExportStyles(child,target.children[i]);});};
const exportCardPng=async index=>{const source=document.querySelector(`.product-card[data-index="${index}"]`);if(!source)return;const clone=source.cloneNode(true);clone.querySelector('.card-footer')?.remove();clone.querySelector('.drag-handle')?.remove();clone.querySelectorAll('[contenteditable]').forEach(el=>el.removeAttribute('contenteditable'));inlineExportStyles(source,clone);clone.style.width=`${source.offsetWidth}px`;clone.style.transform='none';const width=source.offsetWidth,height=source.offsetHeight-source.querySelector('.card-footer')?.offsetHeight||source.offsetHeight;const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px;height:${height}px;overflow:hidden;background:#fff">${clone.outerHTML}</div></foreignObject></svg>`;const blob=new Blob([svg],{type:'image/svg+xml;charset=utf-8'}),url=URL.createObjectURL(blob),img=new Image();img.onload=()=>{const canvas=document.createElement('canvas');canvas.width=width*2;canvas.height=height*2;const ctx=canvas.getContext('2d');ctx.scale(2,2);ctx.drawImage(img,0,0);URL.revokeObjectURL(url);canvas.toBlob(out=>{const a=document.createElement('a');a.href=URL.createObjectURL(out);const p=state.products[index];a.download=`${p.brand}-${p.model}-参数卡.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);},'image/png');};img.onerror=()=>{URL.revokeObjectURL(url);alert('导出图片失败，请重试');};img.src=url;};
const baseRender=render;render=()=>{baseRender();$$('[data-edit]').forEach(btn=>{if(btn.parentElement.querySelector(`[data-export="${btn.dataset.edit}"]`))return;const x=document.createElement('button');x.className='small-btn';x.dataset.export=btn.dataset.edit;x.textContent='保存图片';x.onclick=()=>exportCardPng(+x.dataset.export);btn.parentElement.insertBefore(x,btn);});};
renderFieldControls();render();
}

/* Online single-source sync: this version is intentionally editable by anyone. */
if(location.protocol==='http:'||location.protocol==='https:'){
  const payload=()=>({schema:'vacuum-card-studio-cloud-v1',products:state.products,masterFields:fieldDefs,settings:{visibleFields:state.visibleFields,cardWidth:state.cardWidth,priceAlign:state.priceAlign,imageAlign:state.imageAlign,gridColumns:state.gridColumns},view:{order:state.order,visible:Object.fromEntries(state.products.map(p=>[p.id,!!p.visible])),brand:state.brand||'全部',query:$('#searchInput').value||''}});
  const localSave=save;
  save=()=>{localSave();if(location.hostname.endsWith('github.io')){$('#savedState').textContent='已保存到当前浏览器';return;}fetch('/api/catalog',{method:'PUT',headers:{'content-type':'application/json'},body:JSON.stringify(payload())}).then(r=>{if(!r.ok)throw new Error('cloud save failed');$('#savedState').textContent='已同步到云端';}).catch(()=>{$('#savedState').textContent='本地已保存，云端同步失败';});};
  $('#savedState').textContent='公开编辑模式 · 保存后同步云端';
}
