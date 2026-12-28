document.addEventListener('DOMContentLoaded',()=>{
  const b=document.querySelector('.menu-toggle'),n=document.querySelector('.site-nav');
  if(b&&n)b.addEventListener('click',()=>{
    const o=n.classList.toggle('open');
    b.setAttribute('aria-expanded',String(o));
  });
  const footer=document.querySelector('.site-footer');
  if(footer){
    let links=footer.querySelector('.footer-links');
    if(!links){
      links=document.createElement('nav');
      links.className='footer-links';
      links.setAttribute('aria-label','Book navigation');
      footer.appendChild(links);
    }
    const items=[
      ['Home','index.html'],['The Book','book.html'],['Table of Contents','contents.html'],
      ['Introduction','intro.html'],['Begin Reading','chap1.html'],['Epilogue','epilogue.html'],
      ['About the Author','author.html'],['Contact','contact.html'],['Copyright','copyright.html'],
      ['Privacy','privacy.html'],['Terms','terms.html']
    ];
    const current=location.pathname.split('/').pop()||'index.html';
    items.forEach(([label,href])=>{
      let a=[...links.querySelectorAll('a')].find(link=>link.getAttribute('href')===href);
      if(!a){a=document.createElement('a');a.href=href;a.textContent=label;links.appendChild(a);}
      if(current===href)a.setAttribute('aria-current','page');
    });
  }
});