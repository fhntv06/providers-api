import {
    Navigate,
    Route,
    BrowserRouter,
    Routes,
} from 'react-router-dom'

import { Provider } from 'react-redux'

import { ModalProvider } from '../../app/providers'
import { routes } from '../../app/routes'
import { store } from '../../app/store'

export const App = () => {
    return (
      <Provider store={store}>
        <ModalProvider>
          <BrowserRouter>
              <Routes>
                  {routes.map((route) => <Route key={route.path} {...route} />)}
                  <Route path='*' element={<Navigate to='/'/>}/>
              </Routes>
          </BrowserRouter>
        </ModalProvider>
      </Provider>
    )
}
