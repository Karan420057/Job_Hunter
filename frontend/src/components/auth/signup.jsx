import React, { useEffect, useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { RadioGroup } from '../ui/radio-group'
import { Button } from '../ui/button'
import { Link, useNavigate } from 'react-router-dom'
import { USER_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux'
import store from '@/redux/store'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'
import eyeOpen from '@/assets/eye-open.png'
import eyeClose from '@/assets/eye-close.png'


const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);

    const [input, setInput] = useState({
        fullname:"",
        email:"",
        phoneNumber:"",
        password:"",
        role:"",
        file:""
    });
    const {loading, user} = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({...input, [e.target.name]:e.target.value});
    }

    const changeFileHandler = (e) => {
        setInput({...input, file:e.target.files?.[0]});
    }

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('fullname', input.fullname);
        formData.append('email', input.email);
        formData.append('phoneNumber', input.phoneNumber);
        formData.append('password', input.password);
        formData.append('role', input.role);
        if(input.file) {
            formData.append('file', input.file);
        }
        try {
            dispatch(setLoading(true));
            // const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
            //     headers:{
            //         "Content-Type":"multipart/form-data"
            //     },
            //     withCredentials:true
            // });

            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                    withCredentials:true
                }
            );

            if(res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
            }
        // } catch (error) {
        //     console.log(error);
        //     toast.error(error?.response?.data?.message || "Something went wrong");
        // } finally {
        //     dispatch(setLoading(false));
        // }

        } catch (error) {

            const status = error.response?.status;

            const fallback = status === 404
                ? "Signup API not found (404). Check the deployment."
                : status
                ? `Signup failed (HTTP ${status}).`
                : "Could not reach the signup server.";

            toast.error(error.response?.data?.message || fallback);

        } finally {
            dispatch(setLoading(false));
        }
    }

    useEffect(() => {
    if (user) {
        navigate("/");
    }
}, [user])

  return (
    <div>
      <Navbar/>
      <div className='flex items-center justify-center max-w-7xl mx-auto'>
        <form onSubmit={submitHandler}  className='w-1/2 border border-gray-200 rounded-md p-4 my-10'>
            <h1 className='font-bold text-xl mb-5'>Signup</h1>
            <div className='my-2'>
                <Label htmlFor='fullname'>Full Name</Label>
                <Input type='text' id="fullname" value={input.fullname} name="fullname" onChange={changeEventHandler} placeholder="Enter your name..." />
            </div>
            <div className='my-2'>
                <Label htmlFor='email'>Email</Label>
                <Input type='email' id="email" value={input.email} name="email" onChange={changeEventHandler} placeholder="Enter your email..." />
            </div>
            <div className='my-2'>
                <Label htmlFor='phoneNumber'>Phone Number</Label>
                <Input type='text' id="phoneNumber" value={input.phoneNumber} name="phoneNumber" onChange={changeEventHandler} placeholder="Enter your phone..." />
            </div>
            <div className='my-2 relative'>
                <Label htmlFor='password'>Password</Label>
                <Input type={showPassword ? 'text' : 'password'} id="password" value={input.password} name="password" onChange={changeEventHandler} placeholder="**********" className='pr-16' />
                <img
                    src={showPassword ? eyeClose : eyeOpen}
                    alt="toggle password"
                    className="absolute right-4 top-1/2 -translate-y-1/5 w-6 h-6 cursor-pointer opacity-70 hover:opacity-100"
                    onClick={() => setShowPassword(!showPassword)}
                />
            </div>
            <div className='flex items-center justify-between'>
                <RadioGroup className='flex items-center gap-4 my-5'>
                <div className="flex items-center gap-3">
                    <Input type='radio' name='role' value='student' id='r1' checked={input.role === 'student'} onChange={changeEventHandler}  className='cursor-pointer' />
                    <Label htmlFor="r1">Student</Label>
                </div>
                <div className="flex items-center gap-3">
                    <Input type='radio' name='role' value='recruiter' id='r2' checked={input.role === 'recruiter'} onChange={changeEventHandler} className='cursor-pointer' />
                    <Label htmlFor="r2">Recruiter</Label>
                </div>
                </RadioGroup>
                <div className='flex items-center gap-2'>
                    <Label htmlFor='profile'>Profile</Label>
                    <Input accept='image/*' type='file' id="profile" onChange={changeFileHandler}  className='cursor-pointer' />
                </div>
            </div>
            {
                loading ? <Button className='w-full my-4'> <Loader2 className='mr-2 h-4 w-4 animate-spin'/> Please Wait</Button> : <Button type='submit' className='w-full my-4'>Signup</Button>
            }
            <span className='text-sm'>Already have an account? <Link to='/login' className='text-blue-600'>Login</Link></span>
        </form>
      </div>
    </div>
  )
}

export default Signup
