import React from 'react';
import { useNavigate } from "react-router-dom";
import DesNevbar from '../lib/DesNevbar';
import Balance from './Balance';
import User from './User';
export default function Userdesk() {
    return (
        <>
            <DesNevbar/>
            <Balance/>
            <User/>
        </>
    )
}