// Initialize Vanta.js Waves background
document.addEventListener('DOMContentLoaded', function() {
  // Move home footer to body level so it appears outside content card
  var homeFooter = document.querySelector('.home-footer');
  if (homeFooter) {
    document.body.appendChild(homeFooter);
  }

  // Wait for THREE.js to be fully available
  setTimeout(function() {
    if (typeof VANTA !== 'undefined' && typeof THREE !== 'undefined') {
      var vantaEl = document.getElementById('vanta-bg');
      
      // If vanta-bg doesn't exist, create it
      if (!vantaEl) {
        vantaEl = document.createElement('div');
        vantaEl.id = 'vanta-bg';
        document.body.insertBefore(vantaEl, document.body.firstChild);
      } else {
        // Move it to be a direct child of body if it's nested somewhere else
        document.body.insertBefore(vantaEl, document.body.firstChild);
      }
      
      // Apply styles to ensure full coverage
      vantaEl.style.cssText = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: -1; pointer-events: none;';
      
      VANTA.WAVES({
        el: vantaEl,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: window.innerHeight,
        minWidth: window.innerWidth,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x0a1628,           // Deep ocean blue
        shininess: 35.00,
        waveHeight: 20.00,
        waveSpeed: 0.75,
        zoom: 0.85
      });
    } else {
      console.warn('VANTA or THREE not loaded');
    }
  }, 100);
});
