import Versions from './components/Versions'
import LoginSelector from './components/LoginSelector'

function App(): React.JSX.Element {
  //const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')

  
  return (
    <>
      {Nav === 'Login' && <LoginSelector />}
      {Nav === 'Order' && <ItemSelector />}
      <Versions></Versions>
    </>
  )
}

export default App
