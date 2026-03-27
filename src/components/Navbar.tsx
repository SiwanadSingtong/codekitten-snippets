import React from 'react'
import SearchBox from './ui/SearchBox'
import { Avatar, Button } from '@mui/material'
import { Bell, PlusIcon, Settings } from 'lucide-react'
import Link from 'next/link'

function Navbar() {
  return (
    <nav className='border-b border-[#192b3e] flex items-center justify-between w-full py-4'>
      {/* SEARCH AND ADD SNIPPETS */}
      <div className='flex flex-1 items-center justify-end px-6 gap-6'>
        <SearchBox placeholder='Search snippets, tags, or code...' />
        <Button size='large' variant='contained' startIcon={<PlusIcon size={16} strokeWidth={3} />}>New Snippet</Button>
      </div>
      {/* USER */}
      <div className='flex items-center gap-6 text-white border-l px-8'>
          <Bell />
          <Settings />
          <Link href="/login">
          <Avatar sx={{ width: 32, height: 32 }} />
          </Link>
      </div>
    </nav>
  )
}

export default Navbar