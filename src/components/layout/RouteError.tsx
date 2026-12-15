import { useEffect } from 'react'
import { useRouteError } from 'react-router-dom'

const KEY = 'lr-reload-after-deploy'

/**
 * Após um novo deploy, abas abertas com a versão antiga pedem arquivos (JS e
 * static-loader-data) que não existem mais. Nesse caso, recarrega a página uma vez
 * para buscar a versão nova. Outros erros mostram uma mensagem simples.
 */
function isStaleDeployError(error: unknown) {
  const msg = String((error as Error)?.message ?? error)
  return /dynamically imported module|Importing a module script failed|is not valid JSON|Unexpected token '<'|Failed to fetch/i.test(msg)
}

export function RouteError() {
  const error = useRouteError()
  const stale = isStaleDeployError(error)

  useEffect(() => {
    if (!stale) return
    try {
      if (sessionStorage.getItem(KEY) === location.pathname) return
      sessionStorage.setItem(KEY, location.pathname)
    } catch {
      /* sessionStorage indisponível: recarrega mesmo assim */
    }
    location.reload()
  }, [stale])

  return (
    <div className="container-site py-24 text-center">
      <h1 className="h2 mb-4">{stale ? 'Atualizando o site…' : 'Algo deu errado'}</h1>
      {!stale && (
        <a href={location.pathname} className="font-semibold text-leaf-text underline">
          Recarregar a página
        </a>
      )}
    </div>
  )
}

/** Erros de pré-carregamento do Vite (mesma causa) também recarregam. */
export function installPreloadErrorReload() {
  if (typeof window === 'undefined') return
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault()
    try {
      if (sessionStorage.getItem(KEY) === location.pathname) return
      sessionStorage.setItem(KEY, location.pathname)
    } catch {
      /* ignora */
    }
    location.reload()
  })
}
