import { useEffect, useState, type ReactNode, } from 'react'

export const ClientComponent = ({ children, }: { children: ReactNode }) => {
  const [ mounted, setMounted, ] = useState(false)


  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return <>{ children }</>
}
