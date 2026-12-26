const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const demos={
 logistica:{brand:'RUTA NORTE',title:'Tus envíos, en buenas manos.',text:'Soluciones de paquetería para conectar tu negocio con más destinos.',cta:'Solicitar información',url:'demo.slupdigital.mx/logistica',desc:'Una página para empresas de paquetería y logística.'},
 tienda:{brand:'CASA OLIVA',title:'Encuentra eso que va contigo.',text:'Un catálogo digital para descubrir productos y contactar a la tienda.',cta:'Explorar catálogo',url:'demo.slupdigital.mx/tienda',desc:'Un escaparate digital para comercios y catálogos.'},
 restaurante:{brand:'MESA & SABOR',title:'Un buen momento comienza aquí.',text:'Presenta tu menú, ubicación y opciones para reservar.',cta:'Ver menú',url:'demo.slupdigital.mx/restaurante',desc:'Una página atractiva para restaurantes y cafeterías.'},
 portafolio:{brand:'ALEX RIVERA',title:'Creatividad que toma forma.',text:'Un espacio para mostrar proyectos, habilidades y experiencia.',cta:'Ver proyectos',url:'demo.slupdigital.mx/portafolio',desc:'Un portafolio personal para profesionales y creativos.'}
};
document.querySelectorAll('.lab-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.lab-tab').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});btn.classList.add('active');btn.setAttribute('aria-selected','true');const d=demos[btn.dataset.demo];document.getElementById('preview-brand').textContent=d.brand;document.getElementById('preview-title').textContent=d.title;document.getElementById('preview-text').textContent=d.text;document.getElementById('preview-cta').textContent=d.cta;document.getElementById('preview-url').textContent=d.url;document.getElementById('preview-description').textContent=d.desc;document.getElementById('preview-link').href=`demos/${btn.dataset.demo}/index.html`;}));
const typeSelect=document.getElementById('project-type');const checks=[...document.querySelectorAll('#quote-form input[type=checkbox]')];const estimate=document.getElementById('estimate');function updateEstimate(){const total=Number(typeSelect.value)+checks.filter(c=>c.checked).reduce((s,c)=>s+Number(c.value),0);estimate.textContent=total.toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0});}typeSelect.addEventListener('change',updateEstimate);checks.forEach(c=>c.addEventListener('change',updateEstimate));
document.getElementById('quote-form').addEventListener('submit',e=>{e.preventDefault();const total=Number(typeSelect.value)+checks.filter(c=>c.checked).reduce((s,c)=>s+Number(c.value),0);const chosen=typeSelect.options[typeSelect.selectedIndex].text;const extras=checks.filter(c=>c.checked).map(c=>c.parentElement.textContent.trim()).join(', ')||'Sin funciones adicionales';const msg=`Hola, quiero cotizar un proyecto con SLUP_DigitalMX.%0AProyecto: ${encodeURIComponent(chosen)}.%0AFunciones: ${encodeURIComponent(extras)}.%0AEstimado inicial: ${encodeURIComponent(total.toLocaleString('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}))}.`;document.getElementById('form-feedback').textContent='Tu resumen está listo. Puedes enviarlo por WhatsApp para revisar los detalles.';const link=document.querySelector('.contact-band .button');link.href=`https://wa.me/529999999999?text=${msg}`;link.textContent='Enviar cotización por WhatsApp ↗';});

// CABEZAL: desaparece al bajar y aparece al subir
let lastScroll = window.scrollY;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add('hide-header');
    } else if (currentScroll < lastScroll) {
        header.classList.remove('hide-header');
    }

    lastScroll = currentScroll;
}, { passive: true });