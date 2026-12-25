'use client'
import React, { FC } from 'react'
import localFont from 'next/font/local'
import { Quest } from '@/types'
import Link from 'next/link'

const rubikMono = localFont({ src: '../../fonts/rubik-mono-one.ttf', weight: '400', display: 'swap' })

interface Props {
  data: Quest
}

const Card: FC<Props> = (props) => {
  const { data } = props
  const isActive = data.status === 'active'

  const content = (
    <>
      <div
        style={{ backgroundImage: `url(/${data.key}.jpg)` }}
        className={`${isActive && 'cursor-pointer'} card-image relative
        lg:grayscale-[100%] grayscale-[0%] hover:grayscale-[0%] transition
        bg-cover bg-center bg-no-repeat shadow-xl
        lg:h-full h-80`}
      >
        <div className="inside-card w-full absolute bottom-0">
          <h2
            className={`${rubikMono.className} title-holder p-4 bg-neutral-800 bg-opacity-70`}
          >
            {data.title}
          </h2>
          {isActive && (
            <div className="intro-holder static lg:block overflow-hidden hidden">
              <p className="p-4 text-sm leading-relaxed bg-neutral-800 bg-opacity-70">
                {data.intro}
              </p>
            </div>
          )}
        </div>
      </div>
      {isActive && (
        <div className="intro-holder static lg:absolute shadow-xl overflow-hidden">
          <p className="p-4 text-sm leading-relaxed bg-neutral-900">
            {data.intro}
          </p>
        </div>
      )}
    </>
  )

  const className = 'quest-card relative 2xl:w-3/12 w-full lg:h-full h-fit'
  return isActive ? (
    <Link href={'/quest/' + data.key} className={className}>{content}</Link>
  ) : (
    <div className={className}>{content}</div>
  )
}

export default Card
