import type { JSX, ReactNode, } from 'react'
import styles from './MainContainer.module.scss'

interface Props {
  children: ReactNode
}


export const MainContainer = ({ children, }: Props): JSX.Element => {
  return (
    <main className={ styles.pageWrapper }>
      { children }
    </main>
  )
}
