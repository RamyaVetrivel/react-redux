import { Provider } from 'react-redux'

import CakeContainer from './Components/CakeContainer'
import IcecreamContainer from './Components/IcecreamContainer';
import UserContainer from './Components/UserContainer';
import store from './redux/store'

function App() {

  return (
      <Provider store={store}>
        <CakeContainer />
        <IcecreamContainer />
        <UserContainer />
      </Provider>
  )
}

export default App
