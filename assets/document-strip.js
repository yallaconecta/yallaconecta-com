document.querySelectorAll('.document-strip').forEach(function(strip){
  var button=strip.querySelector('.document-strip-toggle');
  if(!button)return;
  button.hidden=false;
  button.addEventListener('click',function(){
    var paused=strip.classList.toggle('is-paused');
    var label=paused?button.dataset.resume:button.dataset.pause;
    button.textContent=paused?'▶':'Ⅱ';
    button.setAttribute('aria-label',label);
    button.title=label;
  });
});
