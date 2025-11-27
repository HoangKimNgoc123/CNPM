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
import * as message from '../../components/Message/Message'


const SignUpPage = () => {
    const navigate = useNavigate()
    const [isShowPassword, setIsShowPassword] = useState(false)
    const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const mutation = useMutationHook(
        data => UserService.signupUser(data)
        )

    const { data, isPending , isSuccess, isError  } = mutation
   
    useEffect(() => {
      console.log(isSuccess)
      if (isSuccess && data?.status !== 'ERR') {
        message.success()
        mutation.reset() 
        handleNavigateSignIn()
      } else if (isError) {
        message.error()
      }
    }, [isSuccess, isError])

    const handleOnchangeEmail = (value) => {
      setEmail(value)
    }

    const handleOnchangePassword = (value) => {
      setPassword(value)
  }

    const handleOnchangeconfirmPassword = (value) => {
       setConfirmPassword(value)
  }
    const handleNavigateSignIn = () => {
     navigate('/sign-in') 
    }

   const handleSignUp = () => {
     mutation.reset()
     mutation.mutate({ email, password, confirmPassword })
  }
    
    return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgb(0,0,0,0.53)', height: '100vh' }}>
      <div style={{ width: ' 800px', height: '445px', borderRadius: '6px', background: '#fff', display: 'flex' }}>
        <WrapperContainerLeft>
          <h1>Xin chào</h1>
          <p>Đăng nhập hoặc tạo tài khoản</p>
            <InputForm style={{ marginBottom: '10px' }} placeholder="abc@gmail.com" value={email} handleOnchange={handleOnchangeEmail}/>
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
              <InputForm placeholder="password" style={{ marginBottom: '10px' }} type={isShowPassword ? "text" : "password"} 
                value={password} handleOnchange={handleOnchangePassword} />
          </div>

          <div style={{ position: 'relative' }}>
            <span
              onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}
              style={{
                zIndex: 10,
                position: 'absolute',
                top: '4px',
                right: '8px'
              }}
            > {
                isShowConfirmPassword ? (
                  <EyeFilled />
                ) : (
                  <EyeInvisibleFilled />
                )
              }
            </span>
              <InputForm placeholder="confirm password" type={isShowConfirmPassword ? "text" : "password" }
                value={confirmPassword} handleOnchange={handleOnchangeconfirmPassword} />

          </div>
            {data?.status === 'ERR' && <span style={{ color: 'red' }}>{data?.message}</span>}
          <LoadingComponent isPending={isPending}> 
          <ButtonComponent
            disabled= {!email.length || !password.length || !confirmPassword.length}
            onClick={handleSignUp}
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
            textButton={'Đăng ký'}
            styleTextButton={{ color: '#fff', fontSize: '15px', fontWeight: '700' }}
          >
          </ButtonComponent>
            </LoadingComponent>
            <p>Bạn đã có tài khoản? <WrapperTextLight onClick={handleNavigateSignIn} >Đăng nhập</WrapperTextLight></p>

        </WrapperContainerLeft>
        <WrapperContainerRight>
          <Image src={imageLogo} preview={false} alt='imageLogo' height="203px" />
          <h4>Mua sắm tại KTP</h4>
        </WrapperContainerRight>
      </div>
    </div>
  )
}

export default SignUpPage