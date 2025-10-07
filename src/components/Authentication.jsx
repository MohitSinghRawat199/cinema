import React from 'react'
import { Outlet } from 'react-router';

const Authentication = () => {
    let isAuth = false;
    return isAuth ? <Outlet /> : <h1>Please Login to access the page</h1>
}

export default Authentication
