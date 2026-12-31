import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className='h-screen w-screen overflow-hidden'>
      
    </main>
  )
}
