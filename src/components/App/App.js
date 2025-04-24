import {
    Navigate,
    Route,
    BrowserRouter,
    Routes,
} from 'react-router-dom'

import { Provider } from 'react-redux'

import { ModalProvider, UpdateDataProvider } from '../../app/providers'
import { routes } from '../../app/routes'
import { store } from '../../app/store'
import { useEffect } from 'react'
import { removeSessionStorage } from '../../app/utils'

export const App = () => {
  useEffect(() => {
    window.addEventListener('beforeunload', () => {
      removeSessionStorage('tokenData')
    })

    return () => {
      window.removeEventListener('beforeunload', () => {
        removeSessionStorage('tokenData')
      })
    }
  }, [])

    return (
      <Provider store={store}>
        <UpdateDataProvider>
          <ModalProvider>
            <BrowserRouter>
                <Routes>
                    {routes.map((route) => <Route key={route.path} {...route} />)}
                    <Route path='*' element={<Navigate to='/'/>}/>
                </Routes>
            </BrowserRouter>
          </ModalProvider>
        </UpdateDataProvider>
      </Provider>
    )
}
