'use client'
import React from 'react';
import { Button, Link, } from "@heroui/react";
import { authClient } from '@/lib/auth-client';

const MyNavbar = () => {

   const { 
        data: session, 
        
    } = authClient.useSession() 

    console.log(session)

    const user = session?.user

  const signOutHandle = ()=>{
    authClient.signOut()
  }
  return (
    <div>
     <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
  <header className="flex h-16 items-center justify-between px-6">
    <div className="flex items-center gap-3">
      
      <p className="font-bold">ACME</p>
    </div>
    <ul className="flex items-center gap-4">
      <li><Link href="/">Home</Link></li>
      <li><Link href="/signup">SignUp</Link></li>
      <li><Link href="/signin">SignIn</Link></li>
      <div className='text-xs'>{user?.name}</div>
    <Button onClick={signOutHandle} variant='danger'>Sign Out</Button>
      
    </ul>
  </header>
</nav>
    </div>
  );
};

export default MyNavbar;