import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'DÉCOR N MORE | Interior Design & Fit Out Experts in Dubai',
  description: 'Interior design and fit out company in Dubai with 18+ years of experience creating stylish, functional spaces.',
  openGraph: {
    title: 'Interior Decorators And Designers | Dubai, UAE',
    description: 'Transform any space with DÉCOR N MORE, creating high quality interiors that perfectly reflect your dream.',
  },
}

export default function AboutPage() {
  return (
    <main className="h-screen w-full absolute top-0 left-0 flex items-center justify-center">
      <Image src="/Hero.jpg" alt="About Us" width={1000} height={1000} className='w-full h-full object-cover'/>
    </main>
  )
}