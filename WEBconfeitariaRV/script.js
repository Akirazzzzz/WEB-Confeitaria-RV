
function handleSubmit(ev){ ev.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message){ alert('Por favor preencha todos os campos.'); return false; }
  const subject = encodeURIComponent('Contato via site - ' + name);
  const body = encodeURIComponent('Nome: ' + name + '\nEmail: ' + email + '\n\n' + message);
  // Use mailto to open user's email client
  window.location.href = 'mailto:contato@confeitaria-ra.com?subject=' + subject + '&body=' + body;
  return false;
}

// small floating effect on scroll for hero
document.addEventListener('scroll', function(){
  const morph = document.querySelector('.morph');
  if(!morph) return;
  const y = window.scrollY;
  morph.style.transform = 'rotate(' + ( -6 + (y/50) ) + 'deg) translateY(' + Math.min(y/8,40) + 'px)';
});
