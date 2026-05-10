'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
function cn(...inputs: any[]) { return twMerge(clsx(inputs)) }

interface ThreeDMarqueeProps {
  images?: string[]
  className?: string
}

const defaultImages = [
  'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1561998338-13ad7883b20f?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1524169358666-79f22534bc6e?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563298723-dcfebaa392e3?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2670&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=2670&auto=format&fit=crop',
]

const ThreeDMarquee = ({
  images = defaultImages,
  className,
}: ThreeDMarqueeProps) => {
  const chunkSize = Math.ceil(images.length / 3)
  const chunks = Array.from({ length: 3 }, (_, colIndex) => {
    const start = colIndex * chunkSize
    return images.slice(start, start + chunkSize)
  })

  return (
    <div
      className={cn(
        'mx-auto block h-full w-full overflow-hidden rounded-md',
        className
      )}
    >
      <div className='flex size-full items-center justify-center'>
        <div className='aspect-square h-[180%] w-[180%] shrink-0 scale-125 max-xl:h-full max-xl:w-full max-xl:scale-110 max-sm:scale-125'>
          <div
            style={{ transform: 'rotateX(45deg) rotateY(0deg) rotateZ(45deg)' }}
            className='relative top-[-30%] right-[-55%] grid size-full origin-top-left grid-cols-3 gap-5 transform-style-3d max-xl:-top-30 max-xl:right-[-45%] max-sm:top-0 max-sm:gap-2'
          >
            {chunks.map((subarray, colIndex) => (
              <motion.figure
                animate={{ y: colIndex % 2 === 0 ? 100 : -100 }}
                transition={{
                  duration: colIndex % 2 === 0 ? 20 : 25,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'linear'
                }}
                key={colIndex + 'marquee'}
                className='flex w-full flex-col gap-8 max-sm:gap-4'
              >
                {subarray.map((src, imageIndex) => (
                  <div className='relative w-full aspect-[4/3]' key={imageIndex + src}>
                    <img
                      className='absolute inset-0 w-full h-full rounded-2xl bg-neutral-100 object-cover shadow-2xl transition hover:scale-105'
                      src={src}
                      draggable={false}
                      alt={`Image ${imageIndex + 1}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThreeDMarquee
