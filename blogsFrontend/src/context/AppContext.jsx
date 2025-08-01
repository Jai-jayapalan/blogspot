import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast'
import { jwtDecode } from 'jwt-decode'

const appUrl = import.meta.env.MODE === 'development' ? import.meta.env.VITE_APP_LOCAL_URL : import.meta.env.VITE_APP_BASE_URL

axios.defaults.baseURL = appUrl
export const AppContext = createContext()

export const AppProvider = ({ children }) => {

    let ProfileData;
    const [token, setToken] = useState(null);
    const [blogs, setBlogs] = useState([]);
    const [input, setInput] = useState('');
    const [role, setRole] = useState('Admin');
    const [userId, setuserId] = useState('');
    const [selectedAdminId, setSelectedAdminId] = useState('');
    const [adminData, setAdminData] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };
    
    const fetchBlogs = async() => {
        try {
            const {data} = await axios.get('/api/v1/blog/allBlogs');
            data.success ? setBlogs(data.data) : toast.error(data.message)
            console.log(data)
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        const html = document.documentElement;
        html.classList.remove('light', 'dark');
        html.classList.add(theme);
    }, [theme])

    useEffect(() => {
        fetchBlogs();
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('userRole');
        const userId = localStorage.getItem('userId');
        if (token) {
            setToken(token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            try {
                const decoded = jwtDecode(token);
                setAdminData({
                    userName: decoded.name,
                    userEmail: decoded.email,
                    profilePic: decoded.userImg,
                    phoneNumber: decoded.phone,
                    address: decoded.address,
                    role: decoded.role,
                    _id: decoded.id
                });
            } catch (err) {
                console.error("Invalid token", err);
            }
        }
        if (role) {
            setRole(role);
        }
        if (userId) {
            setuserId(userId);
        }
    }, []);

    const val = {
        axios, token, setToken, blogs,
        setBlogs, input, setInput, role, setRole, userId,
        selectedAdminId, setSelectedAdminId, userData: adminData, toggleTheme, theme
    };

    return (
        <AppContext.Provider value={ val }>
            { children }
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    return useContext(AppContext)
}