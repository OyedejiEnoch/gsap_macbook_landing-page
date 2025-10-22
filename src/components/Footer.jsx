import React from 'react'
import { footerLinks } from '../constants'

const Footer = () => {
  return (
    <footer>
      <div className='info'>
        <p>More ways to shop: Find an apple store or other retailer near you. Or call 0000 040 1966</p>
        <img src='/logo.svg' alt='Apple Logo' />
      </div>

      <hr />

      <div className='links'>
        <p>Copyright 2025 Apple Inc. All rights reserved</p>

        <ul >
            {footerLinks.map((links)=>(
                <li key={links.label}>
                    <a href={links.link}>{links.label}</a>
                </li>
            ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
