import React, { useState } from 'react'
import axios from 'axios'

const login = () => {
    const [isRegister , setIsRegister ] = useState(false)
    const [ username , setUsername ] = useState()
    const [ email , setEmail ] = useState()
    const [ password , setPassword] = useState()
    const [ isLoading  , setIsLoading ] = useState(false)
    const emailRegex = "/^((?!\.)[\w-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gim;"

    const userLogin = async () => {
        if(!username || username.trim() === "") {
            return alert("Invalid username!")
        }else if(!email || username.trim() === ""){
            return alert("Invalid email!")
        }else if (!password || password.trim() === ""){
            return alert("Invalid password")
        }
        try {
            setIsLoading(true)
            const response = await axios.post(isRegister ? 'https://quickserve-t1f6.onrender.com/api/v1/user/register' : 'https://quickserve-t1f6.onrender.com/api/v1/user/login' , {
                name: username,
                email,
                password
            })
            console.log(response.data)
            if(response.data.success){
                alert(response?.data?.message)
                setUsername('')
                setEmail('')
                setPassword('')
            }
        } catch (error) {
            console.log("Error Login!" , error?.response?.data?.message)
            alert(error?.response?.data?.message)
        }
        finally {setIsLoading(false)}
    }
  return (
    <div className='w-screen h-screen bg-fuchsia-700 flex justify-center items-center '>
        <form action="" className={`${isLoading && 'opacity-50'} w-[300px] h-[350px] bg-white`} onSubmit={(e)=>{
            e.preventDefault()
            userLogin()
        }}>
                <div className=' py-5 ps-3 bg-fuchsia-950 text-2xl text-white/90'>
                    {
                        isRegister ? 'Sign up' : 'Login'
                    }
                </div>

               <div className='pt-7 flex gap-3 flex-col'>
                    <div className='px-5'>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder='Username' className='border-1 border-black/35 text-black/75 outline-0 p-[3.7px] w-full' />
                    </div>
                    <div className='px-5'>
                        <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' className='border-1 border-black/35 text-black/75  outline-0 p-[3.7px] w-full' />
                    </div>
                    <div className='px-5'>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password' className='border-1 border-black/35 text-black/75  outline-0 p-[3.7px] w-full' />
                    </div>

                    {/* <div className='px-5 flex gap-5'>
                        <button className='p-[0.3rem] text-[0.85rem] px-6 bg-fuchsia-950 text-white/95 active:bg-fuchsia-600 cursor-pointer hover:bg-fuchsia-500'>Sign in</button>

                        <div className='text-[0.85rem] p-[0.3rem] text-fuchsia-600'>Forgot Passowrd?</div>
                    </div> */}

                    <div className='px-5 mt-2'>
                        <button className='bg-fuchsia-950 w-full text-[0.85rem] p-[0.3rem] active:bg-fuchsia-600 cursor-pointer text-white/95 hover:bg-fuchsia-500'>
                            {
                                isRegister ? 'Sign up' : 'Login'
                            }
                        </button>
                        <div className='flex items-center justify-center mt-2 text-fuchsia-600 gap-1'>
                            <div className='text-[0.85rem]'>
                                {
                                    isRegister ? 'Already have an account?' : 'Dont have an account?'
                                }
                            </div>
                            <div className='font-semibold hover:border-b-2 active:opacity-50 cursor-pointer text-[0.87rem]' onClick={()=>{
                                setIsRegister(!isRegister)
                            }}>
                                {
                                    isRegister ? "Login" : "Sign up"
                                }
                            </div>
                        </div>
                    </div>
               </div>
        </form>
    </div>
  )
}
export default login