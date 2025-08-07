import './App.css'
import Todo from './components/Todo'
import { Provider } from 'react-redux'
import { store } from './app/store.js'


function App() {
  return(
    <Provider store={store}>
      <div className="container">
        <div className="header">
          <h1>Todo Master</h1>
          <p>Organize your life, one task at a time</p>
        </div>
        <div className="content">
          <Todo />
        </div>
      </div>
    </Provider>
  ) 
}

export default App
