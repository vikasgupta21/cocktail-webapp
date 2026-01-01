import Image from 'next/image'
import React from 'react'
import { navLinks } from '@/constants'


const Navbar = () => {
  return (
      <nav >
        <div >
       <a href ="#" className='flex items-center gap-2'>
       <Image 
        src = "/images/logo.png"
        alt="mojitio-icon"
        height={32}
        width={32}      
       />
       <p >
         Velvet Pour
       </p>
        </a>

        <ul>
          {
          navLinks.map((textElement) => (
                            <li key={textElement.id}   >
                              {textElement.title}
                           </li>
           ))

          }

        </ul>
       </div>

      </nav>
  )
}

export default Navbar