// The component has no server-side state. Register each internal navigation.
if (window.parent !== window) {
  const signal = (type, values) => parent.postMessage({isStreamlitMessage:true,type,...values}, '*')
  const size = () => signal('streamlit:setFrameHeight',{height:Math.max(480,window.innerHeight)})
  window.addEventListener('message', e => {
    if(e.source===parent && e.data?.type==='streamlit:render') size()
  })
  signal('streamlit:componentReady',{apiVersion:1})
  size()
}

// Streamlit may disable viewport scrolling on the component iframe.
// Keep the content in its own native scroll area, including on iOS.
if (window.parent !== window) {
  const style = document.createElement('style')
  style.textContent = `
    html { height:100%; overflow:hidden }
    html body {
      height:100%; min-height:0; overflow:auto;
      overscroll-behavior-y:contain; -webkit-overflow-scrolling:touch;
      padding-bottom:env(safe-area-inset-bottom, 0px);
    }
  `
  document.head.appendChild(style)
  document.addEventListener('DOMContentLoaded', () => {
    const main = document.getElementById('main')
    if (!main) return
    // Each decision replaces the main scene. Keep dialogs and their scroll independent.
    new MutationObserver(() => document.body.scrollTop = 0)
      .observe(main, {childList:true})
  })
}
