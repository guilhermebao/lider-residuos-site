import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import './index.css'
import { installPreloadErrorReload } from './components/layout/RouteError'

installPreloadErrorReload()

export const createRoot = ViteReactSSG({ routes })
