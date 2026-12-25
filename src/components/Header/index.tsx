'use client'
import { useState } from 'react'
import menu from '@/assets/menu.svg'
import phone from '@/assets/phone.svg'
import telegram from '@/assets/telegram.svg'
import tiktok from '@/assets/tiktok.svg'
import vk from '@/assets/vk.svg'
import whatsapp from '@/assets/whatsapp.svg'
import { formatPhoneNumber } from '@/helpers'
import localFont from 'next/font/local'
import Image from 'next/image'
import Link from 'next/link'
import { contacts } from '@/config'

const rubikMono = localFont({ src: '../../fonts/rubik-mono-one.ttf', weight: '400', display: 'swap' })

export default function Header() {
  const [isExpanded, setExpanded] = useState(false)

  return (
    <header className="bg-neutral-950 absolute w-full z-10 p-4 2xl:px-60 lg:px-40 md:px-20 sm:px-4">
      <div className="flex justify-between">
        <Link className={`${rubikMono.className}`} href="/">
          КЛУБ КВЕСТОВ КАЛИНИНГРАД
        </Link>
        <button
          className="block 2xl:hidden md:hidden"
          onClick={() => setExpanded(!isExpanded)}
        >
          <Image src={menu} alt="menu" />
        </button>
        <div className="hidden 2xl:flex md:flex flex items-center gap-4">
          <a
            className="flex gap-4 items-center"
            href={contacts.phoneLink}
            target="_blank"
          >
            <Image src={phone} alt="Мобильный телефон" className="w-4" />
            <span>{formatPhoneNumber(contacts.phone)}</span>
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.vk}
            target="_blank"
          >
            <Image src={vk} alt="VK" className="w-6" />
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.telegram}
            target="_blank"
          >
            <Image src={telegram} alt="Telegram" className="w-6" />
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.whatsapp}
            target="_blank"
          >
            <Image src={whatsapp} alt="WhatsApp" className="w-6" />
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.tiktok}
            target="_blank"
          >
            <Image src={tiktok} alt="TikTok" className="w-6" />
          </a>
        </div>
      </div>
      <div
        className={`flex flex-col gap-4 2xl:hidden md:hidden overflow-hidden ${
          isExpanded ? 'max-h-fit' : 'max-h-0'     
        }`}
      >
        <a
          className="flex gap-4 items-center mt-6"
          href={contacts.phoneLink}
          target="_blank"
        >
          <Image src={phone} alt="Мобильный телефон" className="w-6" />
          <span>{formatPhoneNumber(contacts.phone)}</span>
        </a>
        <div className="flex items-center gap-4">
          <a
            className="flex gap-4 items-center"
            href={contacts.vk}
            target="_blank"
          >
            <Image src={vk} alt="VK" className="w-8" />
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.telegram}
            target="_blank"
          >
            <Image src={telegram} alt="Telegram" className="w-8" />
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.whatsapp}
            target="_blank"
          >
            <Image src={whatsapp} alt="WhatsApp" className="w-8" />
          </a>
          <a
            className="flex gap-4 items-center"
            href={contacts.tiktok}
            target="_blank"
          >
            <Image src={tiktok} alt="TikTok" className="w-8" />
          </a>
        </div>
      </div>
    </header>
  )
}
