import React from 'react'
import "./Header.css"

const Header = () => {
  return (
    <>
      <div className="header_container">
        <div className="header_rapper">
            <span className='rammer'>
            <div className="header_ailgn">
                <div className="langange">
                    <nav>
                        <ul>
                            <li><span>EN</span></li>
                            <span className='divide'>|</span>
                            <li><span>FR</span></li>
                        </ul>
                    </nav>
                </div>
                <div className="header_link">
                    <nav>
                        <ul>
                            <li><span>WORK</span></li>
                            <span className='divide2'>|</span>
                            <li><span>ABOUT</span></li>
                            <span className='divide3'>|</span>
                            <li><span>CONTACT</span></li>
                            
                        </ul>
                    </nav>
                </div>
                <div className="contentstudio">
                    <span>5S is a content studio</span>
                </div>
            </div>
            <div className="line_ytr"></div>
            </span>
        </div>
      </div>
    </>
  )
}

export default Header
