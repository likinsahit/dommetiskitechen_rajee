const menuToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
menuToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');menuToggle.textContent=open?'×':'☰'});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');if(menuToggle)menuToggle.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
const dateInput=document.querySelector('input[name="date"]');
if(dateInput){const today=new Date();dateInput.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-')}
document.getElementById('bookingForm')?.addEventListener('submit',event=>{event.preventDefault();const form=new FormData(event.currentTarget);const lines=["Hello Dommeti's Kitchen! I'd like to enquire about catering.",`Name: ${form.get('name')}`,`Phone: ${form.get('phone')}`,`Service: ${form.get('service')}`,`Event date: ${form.get('date')||'Not specified'}`,`Guests / meals: ${form.get('quantity')||'Not specified'}`,`Details: ${form.get('message')||'None'}`];const url='https://wa.me/919618609696?text='+encodeURIComponent(lines.join('\n'));window.open(url,'_blank','noopener,noreferrer')});
