
(() => {
  if (location.protocol !== 'https:' || location.hostname !== 'riggola.github.io' ||
      !(location.pathname === '/midway-of-madness' || location.pathname.startsWith('/midway-of-madness/'))) return;
  const startAnalytics = () => {
    window.__midwayDebug("Cloudflare script requested");
    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.async = true;
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.setAttribute('data-cf-beacon', '{"token": "0b7d8192c3734022b134372796bb721d"}');
    beacon.addEventListener("load",()=>window.__midwayDebug("Cloudflare script loaded"));
    document.head.appendChild(beacon);
  };
  if (window.__midwayReady) setTimeout(startAnalytics,0);
  else document.addEventListener('DOMContentLoaded',()=>{if(window.__midwayReady)setTimeout(startAnalytics,0)},{once:true});
})();
