/* Рання установка теми (до малювання сторінки), без inline-скриптів — для сувору CSP. */
try{var s=JSON.parse(localStorage.getItem('rb-set')||'{}');if(s.theme==='light'||s.theme==='dark')document.documentElement.setAttribute('data-theme',s.theme)}catch(e){}
