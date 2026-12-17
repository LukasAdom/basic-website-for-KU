const $=id=>document.getElementById(id)
const plants=[
['Monstera Deliciosa',39,'3','Bright indirect light. Water when the top few centimetres of soil are dry.'],
['Snake Plant',24,'12','Tolerates low light. Let the soil dry out between waterings.'],
['Rubber Plant',32,'3','Give it bright indirect light and wipe the leaves with a damp cloth.'],
['Golden Pothos',18,'12','Tolerates lower light. Trim long vines to encourage bushier growth.'],
['Fiddle Leaf Fig',48,'3','Place near a bright window away from drafts.'],
['Jade Plant',16,'1','Give it plenty of sunlight and let the soil dry completely.'],
['ZZ Plant',28,'12','Tolerates low light. Water sparingly once the soil dries.'],
['Calathea',29,'4','Keep in indirect light with high humidity and lightly moist soil.'],
['Boston Fern',22,'4','Enjoys humidity and evenly moist soil in filtered light.']
]
const filters=['All plants','Easy care','Low light','Large plants','Pet friendly']
let filter=0,savedOnly=false,bag={},saved=[]
try{bag=JSON.parse(localStorage.frondBag||'{}');saved=JSON.parse(localStorage.frondSaved||'[]')}catch{}
function persist(){try{localStorage.frondBag=JSON.stringify(bag);localStorage.frondSaved=JSON.stringify(saved)}catch{}}
const drawer=new bootstrap.Offcanvas($('cart')),popup=$('popup'),search=$('search')
function render(){
 $('heading').textContent=savedOnly?'Saved plants':'Shop plants'
 $('filters').innerHTML=filters.map((label,i)=>`<button class="chip ${filter===i?'active':''}" aria-pressed="${filter===i}" onclick="filter=${i};render()">${label}</button>`).join('')+(savedOnly?'<button class="chip" onclick="resetShop()">Back to shop</button>':'')
 let ids=plants.map((_,i)=>i).filter(i=>(!savedOnly||saved.includes(i))&&(!filter||plants[i][2].includes(filter))&&plants[i][0].toLowerCase().includes(search.value.trim().toLowerCase()))
 const order=$('sort').selectedIndex
 if(order)ids.sort((a,b)=>order===3?plants[a][0].localeCompare(plants[b][0]):(plants[a][1]-plants[b][1])*(order===1?1:-1))
 $('grid').innerHTML=ids.map(i=>{
 let [name,price]=plants[i],liked=saved.includes(i)
 return `<article class="col"><div class="position-relative">
 <button class="photo" onclick="detail(${i})"><img src="${i}.webp" alt="${name}"></button>
 <button class="like ${liked?'saved':''}" aria-label="Save ${name}" aria-pressed="${liked}" onclick="toggleSaved(${i})"><svg><use href="#heart"/></svg></button></div>
 <div class="d-flex align-items-center gap-1 justify-content-between mt-3"><div><button class="name" onclick="detail(${i})">${name}</button><div>€${price}</div></div><button class="plus" aria-label="Add ${name} to bag" onclick="add(${i})">+</button></div></article>`
 }).join('')||`<div class="col-12 w-100 py-5 text-center">${savedOnly&&!saved.length?'Select the heart on a plant to save it here.':'No plants match your search.'}<br><button class="primary mt-3" onclick="resetShop()">Show all plants</button></div>`
}
function resetShop(){search.hidden=true;search.value='';filter=0;savedOnly=false;render()}
function openSearch(){resetShop();search.hidden=false;$('shop').scrollIntoView();search.focus()}
function showSaved(){resetShop();savedOnly=true;render();$('shop').scrollIntoView()}
function toggleSaved(i){saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];persist();render()}
function modal(title,body){
 popup.innerHTML=`<div class="d-flex align-items-center justify-content-between mb-3"><h2 class="fs-2 mb-0">${title}</h2><button class="btn-close" aria-label="Close" onclick="popup.close()"></button></div>${body}`
 popup.showModal()
}
function detail(i){
 let [name,price,,care]=plants[i]
 modal(name,`<img class="d-block mx-auto mw-100" src="${i}.webp" alt="${name}"><p class="mt-3">Ceramic or terracotta pot included as pictured.</p><p>${care}</p><button class="primary w-100" onclick="popup.close();add(${i})">Add to bag · €${price}</button>`)
}
function info(about){
 if(about)modal('About Frond','Frond pairs indoor plants with pots chosen for their shape and colour. Explore the collection by light, size or care needs. This sample shop uses demo checkout only.')
 else modal('Plant care','<h3 class="fs-5">Light</h3><p>Start with bright, indirect light. Look for the low light filter for darker rooms.</p><h3 class="fs-5">Water</h3><p>Check soil moisture first. Water thoroughly when needed and empty any standing water.</p>Open any plant for its specific care tips.')
}
function add(i){change(i,1);drawer.show()}
function change(i,n){bag[i]=(bag[i]||0)+n;if(bag[i]<=0)delete bag[i];persist();cartView()}
function cartView(review=false){
 let total=0,count=0
 let rows=Object.keys(bag).map(i=>{
 let [name,price]=plants[i],n=bag[i];count+=n;total+=n*price
 return `<div class="d-flex align-items-center gap-3 border-bottom py-3"><img width="74" class="rounded" src="${i}.webp" alt=""><div><strong>${name}</strong><div>${review?'Quantity: '+n:`<button class="px-2 py-1" aria-label="Decrease ${name}" onclick="change(${i},-1)">−</button> ${n} <button class="px-2 py-1" aria-label="Increase ${name}" onclick="change(${i},1)">+</button><button class="small text-decoration-underline ms-2" onclick="change(${i},-${n})">Remove</button>`}</div></div><span class="ms-auto">€${n*price}</span></div>`
 }).join('')
 $('count').textContent=count
 $('items').innerHTML=count?rows+`<div class="d-flex justify-content-between fs-5 my-4"><strong>Total</strong>€${total}</div>`+(review?'<p>Demo checkout only. No payment or delivery will be made.</p><button class="primary w-100" onclick="finish()">Confirm demo order</button><button class="mt-3" onclick="cartView()">Edit bag</button>':'<button class="primary w-100" onclick="cartView(true)">Checkout</button>'):'<p>Your bag is empty.</p><button class="primary" data-bs-dismiss="offcanvas">Continue shopping</button>'
}
function finish(){bag={};persist();cartView();$('items').innerHTML='<h3>Demo complete</h3><p>No payment was taken or order sent.</p><button class="primary" data-bs-dismiss="offcanvas">Continue shopping</button>'}
$('cart').addEventListener('hidden.bs.offcanvas',()=>cartView())
render();cartView()
