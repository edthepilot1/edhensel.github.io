// edhensel.com: free-Kindle banner, click-to-play trailer, articles that appear on their publish date
(function(){
  var now = Date.now();

  // Free Kindle days: Dec 26 12:00 AM to Dec 30 11:59 PM Pacific, 2026
  var start = Date.parse('2026-12-26T08:00:00Z'), end = Date.parse('2026-12-31T07:59:00Z');
  var bar = document.getElementById('kindle-free');
  if(bar && now < end){
    if(now >= start){
      document.getElementById('kindle-free-text').innerHTML = '<strong>The Kindle edition is free right now,</strong> through Wednesday, December 30.';
      document.getElementById('kindle-free-btn').hidden = false;
      var price = document.querySelectorAll('.price-note a');
      for(var k = 0; k < price.length; k++) price[k].textContent = 'Kindle free through Dec 30, regularly $9.99';
    }
    bar.hidden = false;
  }

  // Trailer: show a still picture, load YouTube only when someone presses play
  var frames = document.querySelectorAll('.video-frame[data-video]');
  for(var i = 0; i < frames.length; i++){
    frames[i].querySelector('.trailer-play').addEventListener('click', function(e){
      if(e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var box = this.parentNode, f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.getAttribute('data-video') + '?autoplay=1&rel=0&playsinline=1';
      f.title = box.getAttribute('data-title');
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      box.innerHTML = '';
      box.appendChild(f);
      f.focus();
    });
  }

  // Articles: show each scheduled article once it is live on Substack
  var items = document.querySelectorAll('.article-item[data-live]');
  for(var j = 0; j < items.length; j++){
    if(now >= Date.parse(items[j].getAttribute('data-live'))) items[j].hidden = false;
  }
  var note = document.getElementById('series-note');
  if(note){
    if(now >= Date.parse('2027-03-14T13:30:00Z')) note.textContent = '';
    else if(now >= Date.parse('2026-12-27T14:30:00Z')) note.textContent = ' A new one appears every Sunday through March 14.';
  }
})();
