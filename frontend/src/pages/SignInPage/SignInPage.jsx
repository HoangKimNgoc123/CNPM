import React, { useEffect, useState } from 'react'
import { WrapperContainerLeft, WrapperContainerRight, WrapperTextLight } from './style'
import InputForm from '../../components/InputForm/InputForm'
import ButtonComponent from '../../components/ButtonComponent/ButtonComponent'
import { Image } from 'antd'
import imageLogo from '../../assets/images/sign-in.png'
import { EyeFilled, EyeInvisibleFilled } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import * as UserService from "../../service/UserService"
import { useMutationHook } from '../../hook/useMutationHook'
import LoadingComponent from '../../components/LoadingComponent/LoadingComponent'
import { jwtDecode } from "jwt-decode";
import { useDispatch } from 'react-redux'
import { updateUser } from '../../redux/slides/userSlide'

const SignInPage = () => {
  const [isShowPassword, setIsShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()

  const navigate = useNavigate()

  const mutation = useMutationHook(
    data => UserService.loginUser(data)
    )
    const { data, isPending, isSuccess} = mutation

    useEffect(() => {
      if(isSuccess) {
         navigate('/')
        console.log('data', data)
        localStorage.setItem('access_token', data?.access_token)
        if (data?.access_token) {
          const decoded = jwtDecode(data?.access_token)
          console.log('decoded', decoded)
          if(decoded?.id) {
            handleGetDetailUsers(decoded?.id, data?.access_token )
          }
        }
      }
    }, [isSuccess])

    const handleGetDetailUsers = async (id, token) => {
      const res = await UserService.getDetailsUser(id, token)
      dispatch(updateUser({...res?.data, access_token: token}))
    }

  const handleNavigateSignup = () => {
    navigate('/sign-up')
  }

  const handleOnchangeEmail = (value) => {
    setEmail(value)
  }

  const handleOnchangePassword = (value) => {
    setPassword(value)
  }
  const handleSignin = () => {
    mutation.mutate({
      email,
      password
    })
  }

  return (
   <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgb(0,0,0,0.53)', height: '100vh'}}>
      <div style={{ width: ' 800px', height: '445px', borderRadius: '6px', background: '#fff', display: 'flex' }}>
        <WrapperContainerLeft>
          <h1>Xin chào</h1>
          <p>Đăng nhập hoặc tạo tài khoản</p>
          <InputForm style={{ marginBottom : '10px'}} placeholder = "abc@gmail.com" value={email} handleOnchange={handleOnchangeEmail}/>
          <div style={{ position: 'relative' }}>
            <span 
            onClick={() => setIsShowPassword(!isShowPassword)}
            style={{
              zIndex: 10,
              position: 'absolute',
              top: '4px',
              right: '8px'
            }}
            > {
              isShowPassword ? (
                <EyeFilled />
              ) : (
                <EyeInvisibleFilled />
              )
            }
            </span>
            <InputForm placeholder="password" type={isShowPassword ? "text" : "password"} value={password} handleOnchange={handleOnchangePassword} />
          </div>
          {data?.status === 'ERR' && <span style={{ color: 'red' }}>{data?.message}</span> }
          <LoadingComponent isPending= {isPending}> 
          <ButtonComponent
            disabled={!email.length || !password.length }
            onClick={handleSignin}
            border={false}
            size={40}
            styleButton={{
              background: 'rgb(255, 57, 69)',
              height: '48px',
              width: '100%',
              border: 'none',
              borderRadius: '4px',
              margin: '26px 0 10px'
            }}
            textButton={'Đăng nhập'}
            styleTextButton={{ color: '#fff', fontSize: '15px', fontWeight: '700' }}
          >
          </ButtonComponent>
          </LoadingComponent>
          <p><WrapperTextLight>Quên mật khẩu?</WrapperTextLight> </p>
          <p>Chưa có tài khoản? <WrapperTextLight onClick={handleNavigateSignup}> Tạo tài khoản</WrapperTextLight></p>

        </WrapperContainerLeft>
        <WrapperContainerRight>
          <Image src={imageLogo} preview = {false} alt='imageLogo' height="203px"/>
          <h4>Mua sắm tại KTP</h4>
        </WrapperContainerRight>
      </div>
   </div>
  )
}

export default SignInPage