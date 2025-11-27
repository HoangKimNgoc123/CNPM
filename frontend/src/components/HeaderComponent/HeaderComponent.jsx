import React from 'react'
import { Badge, Col, Row } from 'antd';
import { WrapperHeader, WrapperHeaderAccount, WrapperTextHeader, WrapperTextHeaderSmall } from './style';
import { UserOutlined, CaretDownOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import ButtonInputSearch from '../ButtonInputSearch/ButtonInputSearch';
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { Popover } from 'antd';
import * as UserService from "../../service/UserService"
import { resetUser } from '../../redux/slides/userSlide';

const HeaderComponent = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const user = useSelector((state) => state.user)
  const handleNavigateLogin = () => {
    navigate('/sign-in')
  }
  const handleLogout = async () => {
    await UserService.logoutUser()
    dispatch(resetUser())
  }

  const content = (
    <div>
      <p style={{ cursor:'pointer'}} onClick={handleLogout}>Đăng xuất</p>
      <p style={{ cursor: 'pointer' }} onClick={() => navigate('/profile-user')}>Thông tin người dùng</p>
    </div>
  );



  return (
    <div style={{ width: '100%', background: 'rgb(26, 148, 255', display: 'flex', justifyContent: 'center' }}>
        <WrapperHeader>
            <Col span={5}>
                  <WrapperTextHeader>CỬA HÀNG BÁN LAPTOP</WrapperTextHeader>
            </Col>
            <Col span={13}>
                  <ButtonInputSearch
                    size = "large"
                    bordered = {false}
                    textButton="Tìm Kiếm"
                  placeholder="Input search text" 
                  />
            </Col>
            <Col span={6} style={{ display: 'flex', gap: '54px', alignItems: 'center'}}>
                  <WrapperHeaderAccount>
                    <UserOutlined style={{ fontSize : '30px'}}/>
                    {!user?.access_token ? (
                      <> 
                      <Popover content={content} trigger="click">
                  <div style={{ cursor: 'pointer' }}>{user?.name.length ? user?.name : user?.email}</div>
                     </Popover>
                      </>
                    ) : (
                <div onClick={handleNavigateLogin} style={{ cursor: 'pointer' }}>
                  <WrapperTextHeaderSmall>Đăng nhập/ Đăng Ký</WrapperTextHeaderSmall>
                  <div>
                    <WrapperTextHeaderSmall>Tài khoản</WrapperTextHeaderSmall>
                    <CaretDownOutlined />
                  </div>
                </div>
                    )}
                    
                  </WrapperHeaderAccount>
                  <div>
                      <Badge count = {4} size= "small"> 
                      <ShoppingCartOutlined style={{ fontSize : '25px', color: '#fff'}}/>
                      </Badge>                     
                      <WrapperTextHeaderSmall>Giỏ hàng</WrapperTextHeaderSmall>
                  </div>
            </Col>
          </WrapperHeader>
    </div>
  )
}

export default HeaderComponent