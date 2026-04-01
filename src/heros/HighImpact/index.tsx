'use client'

import React, { useEffect } from 'react'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { RichText } from '@/components/RichText'
import { useHeaderTheme } from '@/providers/HeaderTheme'

import type { Page } from '@/payload-types'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('light')
  })

  return (
    <div className="relative flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 container flex flex-col items-center justify-center gap-8">
        <h1 className="text-center text-8xl font-bold">
          Draped with Elegance.
          <br />
          <span className="text-amber-600 italic">Born in the UAE.</span>
        </h1>
        <div className="">
          {richText && (
            <RichText className="text-primary text-9xl" data={richText} enableGutter={false} />
          )}
          {Array.isArray(links) && links.length > 0 && (
            <ul className="flex gap-4 md:justify-center">
              {links.map(({ link }, i) => {
                return (
                  <li key={i}>
                    <CMSLink {...link} size={'lg'} />
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
      <div className="min-h-dvh select-none">
        {media && typeof media === 'object' && (
          <Media fill imgClassName="-z-10 object-cover" priority resource={media} />
        )}
      </div>
    </div>
  )
}
