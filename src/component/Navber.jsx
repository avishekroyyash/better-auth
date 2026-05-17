'use client'
import React from 'react';
import { Link } from "@heroui/react";
import { signOut, useSession } from '@/lib/auth-client';

const Navber = () => {
    const {data,isPending} = useSession();
    
    if(isPending){
     return <div>Loading.........</div>
    }

    //console.log(data,'this is data')
    const user = data?.user;
    console.log(user,'this is user')

    return (
   <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
  <header className="flex h-16 items-center justify-between px-6">
    <div className="flex items-center gap-3">
      
      <p className="font-bold">ACME</p>
    </div>
    <ul className="flex items-center gap-4">
      <li><Link href="#">Features</Link></li>
      <li><Link href="/auth/signup">Create Account</Link></li>
    </ul>
    <div>
     {
        user ? <div>
            <h1>Welcome {user.name}</h1>
            <button onClick={()=>signOut()}>Signout</button>
        </div> : <div>
            <Link href='/auth/signin'>Signin</Link>
        </div>
     }
    </div>
  </header>
</nav>

    );
};

export default Navber;