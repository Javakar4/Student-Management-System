import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const [mobileOpen, setMobileOpen] = React.useState(false)

    const navigate = useNavigate();


    return (
        <>

            <section className='flex flex-col items-center bg-linear-to-b from-[#F8F3F9] to-[#D9D9FF] px-4' >

                <div className="flex flex-wrap items-center justify-center gap-2 pl-2 pr-4 py-1.5 mt-10 rounded-full bg-white/50 border border-white">
                    <div className="relative flex size-3.5 items-center justify-center">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping duration-300"></span>
                        <span className="relative inline-flex size-2 rounded-full bg-green-600"></span>
                    </div>
                    <p className="text-sm text-black/60">Welcome to SMS</p>
                </div>

                <h1 className='text-4xl md:text-[66px]/19 text-center max-w-2xl mt-8 text-gray-800 bg-clip-text leading-tight font-medium'>Student Management System</h1>
                <p className="text-sm text-gray-600 text-center max-w-[630px] mt-4">
                    We design high-impact websites that convert and scale. From sleek interfaces to full stack experiences, we bring your brand to life online.
                </p>

                <div className='flex gap-3 mt-10'>
                    <button onClick={()=>navigate('/allstudents')} className="bg-violet-600 hover:bg-violet-700 text-white text-xs md:text-sm px-6 py-3 rounded-lg transition cursor-pointer">
                        All Students
                    </button>
                    <button onClick={()=>navigate('/addstudents')} className="bg-white hover:bg-white/5 border border-violet-400 text-gray-600 text-xs md:text-sm px-5 py-3 rounded-lg transition cursor-pointer">
                        Add Students
                    </button>
                </div>

                <div className='w-full max-w-[800px] h-[3px] mt-10 bg-linear-to-r from-white/10 via-violet-600 to-white/10'></div>

                <div className='grid grid-cols-2 md:grid-cols-4 gap-8 py-18 max-w-[930px] w-full'>
                    <div className='text-center'>
                        <h2 className='font-medium text-2xl md:text-3xl text-gray-800'>20+</h2>
                        <p className='text-xs md:text-sm text-gray-500'>Years Experience</p>
                    </div>
                    <div className='text-center'>
                        <h2 className='font-medium text-2xl md:text-3xl text-gray-800'>12k+</h2>
                        <p className='text-xs md:text-sm text-gray-500'>Projects Completed</p>
                    </div>
                    <div className='text-center'>
                        <h2 className='font-medium text-2xl md:text-3xl text-gray-800'>5k+</h2>
                        <p className='text-xs md:text-sm text-gray-500'>Happy Customers</p>
                    </div>
                    <div className='text-center'>
                        <h2 className='font-medium text-2xl md:text-3xl text-gray-800'>5+</h2>
                        <p className='text-xs md:text-sm text-gray-500'>Countries</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home