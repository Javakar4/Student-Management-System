// AppContext.jsx
import React, { useContext, createContext, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import assets from '../assets/assets'

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(false);
    const [users, setUsers] = useState([]);
    const dummyStudents = assets.dummyStudents;
    const [students, setStudents] = useState(dummyStudents) //dummyStudents


    const values = { Link, navigate, useParams, isLogin, setIsLogin, users, setUsers, students, setStudents };

    return (
        <AppContext.Provider value={values}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
