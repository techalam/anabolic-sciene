import React from 'react'

const Footer = () => {
  return (
     <footer className="py-8 sm:py-10 text-center text-zinc-500 text-xs sm:text-sm border-t border-zinc-200 bg-zinc-50">
        © {new Date().getFullYear()} Anabolic. All rights reserved.
      </footer>
  )
}

export default Footer