import {
    Navigate,
    Route,
    BrowserRouter,
    Routes,
} from 'react-router-dom'

import { ModalProvider } from '../../app/providers'
import { routes } from '../../app/routes'

export const App = () => {
    return (
      <ModalProvider>
        <BrowserRouter>
            <Routes>
                {routes.map((route) => <Route key={route.path} {...route} />)}
                <Route path='*' element={<Navigate to='/'/>}/>
            </Routes>
        </BrowserRouter>
      </ModalProvider>
    )
}
