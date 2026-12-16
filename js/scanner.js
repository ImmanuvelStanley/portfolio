/* Self-contained demo. All readings and signals are simulated. */
(() => {
  'use strict';
  const scanner = document.querySelector('.instrument');
  if (!scanner) return;
  const find = s => scanner.querySelector(s);
  const actions = [...scanner.querySelectorAll('[data-action]')];
  const response = find('.reading');
  const noMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let fault = false;
  let busy = false;
  const messages = {
    scanning: ['Scanning', 'Checking for a reply…', 'The scanner asks the engine computer to identify itself. A reply tells us that the connection is working.'],
    normal: ['Connected', 'Scan complete · No faults', 'The engine computer replied. Notice how the lines separate when a message passes. Try Inject short to interrupt the connection.'],
    fault: ['Signal lost', 'A simulated short has interrupted the signal', 'The upper line has dropped and the engine speed is unavailable. Run another scan to find out which computer stopped replying.'],
    detected: ['No reply', 'U0100 · Lost communication', 'The engine computer did not reply. The code describes the missing connection. Choose Clear DTC to reset this demo.'],
    clear: ['Resetting', 'Restoring the connection…', 'The simulator is removing the fault and checking the connection again.'],
    restored: ['Connected', 'Simulation reset · Signal restored', 'The engine computer is responding again. This demo removes the fault as it resets. Clearing a code alone does not repair a real vehicle.'],
    ready: ['Connected', 'No code to clear', 'The network is healthy. Try Inject short, then Run scan to see how the diagnosis changes.']
  };

  function wave(upper) {
    const idle = upper ? 56 : 62;
    const high = upper ? 21 : 97;
    let d = 'M0 '+idle;
    for(let start=0; start<780; start+=260) {
      for (const [offset,width] of [[14,26],[54,17],[86,46],[163,13],[192,35]]) {
        const x=start+offset;
        d+=' H'+x+' V'+high+' H'+(x+width)+' V'+idle;
      }
    }
    return d+' H780';
  }
  function updateSignals(){
    find('#high-wave').setAttribute('d',fault?'M0 108H780':wave(true));
    find('#low-wave').setAttribute('d',fault?'M0 62H780':wave(false));
    find('#rpm').textContent=fault?'—':'820';
    find('#volts').textContent='14.2 V';
    scanner.classList.toggle('disconnected',fault);
  }
  function display(state,code) {
    scanner.dataset.state=state;
    const [connection,title,explanation]=messages[state];
    find('.bus-badge').textContent=connection;
    find('#dtc').textContent=code;
    response.querySelector('strong').textContent=title;
    response.querySelector('p').textContent=explanation;
    if(!noMotion.matches && !document.documentElement.classList.contains('paused')){
      response.animate([{opacity:.45,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:270});
    }
  }
  function operate(action){
    if(busy)return;
    if(action==='fault'){
      if(!fault){
        fault=true;
        updateSignals();
        display('fault','Pending');
      }
      return;
    }
    const reset=action==='clear';
    if(reset && !fault){display('ready','None');return}
    busy=true;
    scanner.setAttribute('aria-busy','true');
    actions.forEach(b=>b.setAttribute('aria-disabled','true'));
    display(reset?'clear':'scanning','…');
    const finish=()=>{
      busy=false;
      if(reset){fault=false;updateSignals()}
      display(reset?'restored':fault?'detected':'normal',fault?'U0100':'None');
      actions.forEach(b=>b.removeAttribute('aria-disabled'));
      scanner.removeAttribute('aria-busy');
    };
    setTimeout(finish,noMotion.matches||document.documentElement.classList.contains('paused')?100:1300);
  }
  actions.forEach(button=>button.addEventListener('click',()=>operate(button.dataset.action)));
  updateSignals();
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>scanner.classList.toggle('offline',!entry.isIntersecting)).observe(scanner);
  }
})();
