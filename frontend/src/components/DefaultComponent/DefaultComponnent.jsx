import React from 'react'
import HeaderComponent from '../HeaderComponent/HeaderComponent'

const DefaultComponnent = ({children}) => {
  return (
    <div>
        <HeaderComponent />
        {children}
    </div>
  )
}

export default DefaultComponnent