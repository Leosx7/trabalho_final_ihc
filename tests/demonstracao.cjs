const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
const browser=await chromium.launch({args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:1280,height:800},recordVideo:{dir:'video',size:{width:1280,height:800}},locale:'pt-BR'});
const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
const shot=name=>p.screenshot({path:'evidencias/'+name+'.png'});
const pause=(ms=950)=>p.waitForTimeout(ms);const click=s=>p.locator(s).click();
await p.goto('file://'+path.resolve('index.html'));await pause();await shot('agenda');
async function add(title,course,type,due){
await click('#add');await pause(450);await p.getByLabel('Título',{exact:true}).pressSequentially(title,{delay:65});
await p.locator('[name=course]').fill(course);await p.locator('[name=type]').selectOption(type);await p.locator('[name=due]').fill(due);await pause();await shot('formulario');await p.getByText('Salvar',{exact:true}).click();await pause()}
await add('Avaliação de interfaces','IHC','Trabalho','2026-12-18');await add('Prova de SQL','Banco de Dados','Prova','2026-12-19');
await p.getByRole('button',{name:'Editar'}).first().click();await p.locator('[name=due]').fill('2026-12-21');await pause();await p.getByText('Salvar',{exact:true}).click();await pause();
await p.locator('#subject').selectOption('IHC');await p.locator('#status').selectOption('pending');await p.locator('#search').fill('avaliacao');assert.equal(await p.locator('.row').count(),1);await shot('filtro');await pause();
await p.getByRole('button',{name:'Concluir',exact:true}).click();await pause();await p.locator('#status').selectOption('done');assert.match(await p.locator('.row').innerText(),/Concluída/);await pause();await p.reload();assert.match(await p.locator('#list').innerText(),/21\/12\/2026/);await pause();
await p.getByRole('button',{name:'Excluir',exact:true}).first().click();await pause();await shot('exclusao');await click('#keep');assert.equal(await p.locator('.row').count(),2);
await p.getByRole('button',{name:'Excluir',exact:true}).first().click();await click('#remove');assert.equal(await p.locator('.row').count(),1);await pause();
await p.setViewportSize({width:360,height:740});assert(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await click('#add');await p.keyboard.press('Escape');assert.equal(await p.locator('dialog[open]').count(),0);await p.getByRole('button',{name:'Reabrir'}).click();assert.equal(await p.locator('#pending').innerText(),'1');assert.deepEqual(errors,[]);
await ctx.close();await browser.close();console.log('Testes funcionais, persistência, teclado e largura 360 px: OK');
})().catch(e=>{console.error(e);process.exit(1)})
