import { Button, TextField } from '@mui/material'
import React from 'react'

function LoginPage() {
  return (
    <div className='h-full w-full flex flex-col items-center justify-center gap-6'>
      {/* HEADER */}
      <h1 className='text-4xl font-black text-primary tracking-tight'>Code Kitten Snippets</h1>
      <p className='text-white/50 text-sm font-semibold'>Access your achitectural codebase</p>
      {/* FORM */}
      <div className='bg-[#05182a] p-6 rounded-lg flex flex-col'>
          {/* EMAIL */}
          <TextField variant='outlined' label="Email" />
          <Button variant='contained'>Sign in</Button>
      </div>
    </div>
  )
}

export default LoginPage