import {
    Navigate,
    Route,
    BrowserRouter,
    Routes,
} from 'react-router-dom'

import { routes } from '../../app/routes'

export const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                {routes.map((route) => <Route key={route.path} {...route} />)}
                <Route path='*' element={<Navigate to='/'/>}/>
            </Routes>
        </BrowserRouter>
    )
}
