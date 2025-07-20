import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-hot-toast'

const appUrl = import.meta.env.MODE === 'development' ? import.meta.env.VITE_APP_LOCAL_URL : import.meta.env.VITE_APP_BASE_URL

axios.defaults.baseURL = appUrl
export const AppContext = createContext()

export const AppProvider = ({ children }) => {

    const navigate = useNavigate()

    const [token, setToken] = useState(null);
    const [blogs, setBlogs] = useState([]);
    const [input, setInput] = useState('');

    const fetchBlogs = async() => {
        try {
            const {data} = await axios.get('/api/v1/blog/allBlogs');
            data.success ? setBlogs(data.data) : toast.error(data.message)
        } catch (error) {
            toast.error(data.message)
        }
    }

    useEffect(() => {
        fetchBlogs()
        const token = localStorage.getItem('token')
        if(token) {
            setToken(token)
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
    },[])

    const val = {
        axios, token, setToken, blogs,
        setBlogs, input, setInput, navigate
    }

    return (
        <AppContext.Provider value={ val }>
            { children }
        </AppContext.Provider>
    )
}

export const useAppContext = () => {
    return useContext(AppContext)
}