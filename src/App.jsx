import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux"
import Store from './components/Store'
import Demo from './components/Demo'

function App() {

  return(
    <>
    <Provider store={Store}>
       <Demo />
      </Provider>
    </>
  )
}

export default App