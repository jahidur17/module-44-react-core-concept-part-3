import './App.css'
import ControlledFiled from './components/ControlledFiled/ControlledFiled'
import FormAction from './components/FormAction/FormAction'
import ProductManagement from './components/ProductManagement/ProductManagement'
import SimpleForm from './components/SimpleForm/SimpleForm'
import UnControlledFiled from './components/Uncontroledfiled/UnControlledFiled'
import Uncontroledfiled from './components/Uncontroledfiled/UnControlledFiled'
import HookForm from './hookForm/hookForm'

function App() {
  

  return (
    <>
      
      <h1>Explore React Form</h1>
      {/* <SimpleForm></SimpleForm> */}
      {/* <FormAction></FormAction> */}
      {/* <ControlledFiled></ControlledFiled> */}
      {/* <UnControlledFiled></UnControlledFiled> */}
      {/* <HookForm></HookForm> */}
      <ProductManagement></ProductManagement>
      
       
    </>
  )
}

export default App
