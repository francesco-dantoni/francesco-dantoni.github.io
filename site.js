(() => {
  const stack = document.querySelector('.stack');
  if (stack) {
    const buttons = stack.querySelectorAll('button');
    let selected = null;
    const show = key => {
      stack.classList.toggle('on', key !== null);
      stack.querySelectorAll('img').forEach(img => img.classList.toggle('sel',img.dataset.k === key));
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.k === key)));
    };
    buttons.forEach(b => {
      b.onclick = () => { selected = selected === b.dataset.k ? null : b.dataset.k; show(selected); };
      b.onpointerenter = e => { if (e.pointerType === 'mouse') show(b.dataset.k); };
      b.onpointerleave = () => show(selected);
      b.onkeydown = e => { if(e.key === 'Escape') { selected = null; show(null); } };
    });
  }
  const button = document.querySelector('.con button, .share');
  if (button) {
    const normal = button.textContent;
    const value = document.querySelector('.mail')?.textContent || document.querySelector('link[rel=canonical]').href;
    let timer;
    button.hidden = false;
    button.onclick = async () => {
      clearTimeout(timer);
      try { await navigator.clipboard.writeText(value); }
      catch {
        const input = document.createElement('input');
        input.value = value;
        input.readOnly = true;
        input.style.cssText = 'position:fixed;left:0;bottom:0';
        document.body.append(input);
        input.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch {}
        input.remove();
        button.focus({preventScroll:true});
        if (!copied) { window.prompt(normal,value); return; }
      }
      button.textContent = button.dataset.d;
      timer = setTimeout(() => {button.textContent = normal;},2200);
    };
  }
  const it = document.documentElement.lang === 'it';
  if ('HTMLDialogElement' in window) {
    for (const link of document.querySelectorAll('.zoom')) {
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const dialog = document.createElement('dialog');
        dialog.className = 'viewer';
        const img = link.querySelector('img').cloneNode();
        img.loading = 'eager';
        dialog.setAttribute('aria-label',img.alt);
        const close = document.createElement('button');
        close.textContent = it ? 'Chiudi ×' : 'Close ×';
        close.onclick = () => dialog.close();
        const full = document.createElement('a');
        full.href = link.href;
        full.textContent = it ? 'Dimensioni originali ↗' : 'Full size ↗';
        full.target = '_blank';
        full.rel = 'noopener';
        const bar = document.createElement('div');
        bar.append(full,close);
        dialog.append(bar,img);
        document.body.append(dialog);
        dialog.onclose = () => {dialog.remove(); link.focus({preventScroll:true});};
        dialog.onclick = evt => {if(evt.target === dialog) dialog.close();};
        dialog.showModal();
        close.focus();
      });
    }
  }
})();
