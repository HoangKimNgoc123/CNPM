import React, { useState } from 'react'
import { WrapperContentProfile, WrapperHeader, WrapperInput, WrapperLabel } from './style'
import InputForm from '../../components/InputForm/InputForm'
import ButtonComponent from '../../components/ButtonComponent/ButtonComponent'
import { useSelector } from 'react-redux'
const ProfilePage = () => {
    const user = useSelector((state) => state.user)
    const [email, setEmail] = useState(user?.email)
    const [name, setName] = useState(user?.name)
    const [address, setAddress] = useState(user?.address)
    const [phone, setPhone] = useState(user?.phone)

    const handleOnchangeEmail = () => {

    }
    const handleOnchangeName = () => {

    }
    const handleOnchangeAddress = () => {

    }
    const handleOnchangePhone = () => {

    }
    const handleUpdate = () => {

    }
  return (
    <div style={{ width: '1270px', margin: '0 auto', height: '500px'}}>
          <WrapperHeader>Thông tin người dùng</WrapperHeader>
          <WrapperContentProfile>
            <WrapperInput> 
                  <WrapperLabel htmlFor='name'>Name </WrapperLabel>
                  <InputForm style={{ with: '300px' }} id="name" value={name} onChange={handleOnchangeName}/>
                  <ButtonComponent
                      onClick={handleUpdate}
                      size={40}
                      styleButton={{
                          height: '30px',
                          width: 'fit-content',
                          border: '1px solid rgb(26, 148, 255)',
                          borderRadius: '4px',
                          padding: '4px 6px'
                      }}
                      textButton={'Cập nhập'}
                      styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                  >
                  </ButtonComponent>

              </WrapperInput>
              <WrapperInput>
                  <WrapperLabel htmlFor='email'>Email </WrapperLabel>
                  <InputForm style={{ with: '300px' }} id="email" value={email} onChange={handleOnchangeEmail}></InputForm>
                  <ButtonComponent
                      onClick={handleUpdate}
                      size={40}
                      styleButton={{
                          height: '30px',
                          width: 'fit-content',
                          border: '1px solid rgb(26, 148, 255)',
                          borderRadius: '4px',
                          padding: '4px 6px'
                      }}
                      textButton={'Cập nhập'}
                      styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                  >
                  </ButtonComponent>

              </WrapperInput>
              <WrapperInput>
                  <WrapperLabel htmlFor='address'>Address </WrapperLabel>
                  <InputForm style={{ with: '300px' }} id="address" value={address} onChange={handleOnchangeAddress}></InputForm>
                  <ButtonComponent
                      onClick={handleUpdate}
                      size={40}
                      styleButton={{
                          height: '30px',
                          width: 'fit-content',
                          border: '1px solid rgb(26, 148, 255)',
                          borderRadius: '4px',
                          padding: '4px 6px'
                      }}
                      textButton={'Cập nhập'}
                      styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                  >
                  </ButtonComponent>

              </WrapperInput>
              <WrapperInput>
                  <WrapperLabel htmlFor='phone'>Phone </WrapperLabel>
                  <InputForm style={{ with: '300px' }} id="phone" value={phone} onChange={handleOnchangePhone}></InputForm>
                  <ButtonComponent
                      onClick={handleUpdate}
                      size={40}
                      styleButton={{
                          height: '30px',
                          width: 'fit-content',
                          border: '1px solid rgb(26, 148, 255)',
                          borderRadius: '4px',
                          padding: '4px 6px'
                      }}
                      textButton={'Cập nhập'}
                      styleTextButton={{ color: 'rgb(26, 148, 255)', fontSize: '15px', fontWeight: '700' }}
                  >
                  </ButtonComponent>

              </WrapperInput>
          </WrapperContentProfile>
    </div>
  )
}

export default ProfilePage