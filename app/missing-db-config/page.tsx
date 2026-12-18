import Image from 'next/image'

import Footer from '@/components/Footer'
import { getServerLocale } from '@/lib/i18n/server'

import config from '../config'

export default async function MissingDBConfigPage() {
  const vi = (await getServerLocale()) === 'vi'
  return (
    <div className='flex min-h-dvh flex-col bg-neutral text-center'>
      <main className='mx-auto flex max-w-lg flex-1 flex-col items-center justify-center gap-6 px-6 py-12'>
        <Image src='/icon.png' alt='' width={112} height={112} className='rounded-2xl' unoptimized />
        <h1 className='font-serif text-5xl font-semibold text-stone-900'>
          {config.siteName}
        </h1>
        <p className='text-lg text-amber-800'>
          {vi ? 'Gìn giữ cội nguồn, kết nối thế hệ' : 'Honouring our roots, connecting generations'}
        </p>
        <p role='status' className='text-sm leading-relaxed text-stone-600'>
          {vi
            ? 'Đang chờ kết nối cơ sở dữ liệu. Chức năng đăng nhập và đăng ký chưa mở.'
            : 'Waiting for database configuration. Sign-in and registration are currently unavailable.'}
        </p>
      </main>
      <Footer />
    </div>
  )
}
