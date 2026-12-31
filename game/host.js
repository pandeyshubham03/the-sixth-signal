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
