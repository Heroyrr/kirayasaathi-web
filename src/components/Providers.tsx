'use client'
import { useState } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '@/store'
import { NavLoaderProvider } from './NavLoader'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore)
  return (
    <Provider store={store}>
      <NavLoaderProvider>{children}</NavLoaderProvider>
    </Provider>
  )
}
