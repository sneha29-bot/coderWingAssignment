import { Link } from "react-router-dom";


const Register = ()=>{
    return(

        <div className='w-full h-screen flex items-center justify-center bg-gray-100'> 
                   
            <div className='w-[350px] p-6 bg-white shadow-lg rounded-md text-center'>

                <h2 className="text-2xl font-semibold mb-4">Register</h2>
                <form className='flex flex-col gap-4'>
                <input className='border p-3 rounded-md' type="text" placeholder="Name*"/>
                <input className='border p-3 rounded-md' type="email" placeholder="Email*"/>
                <input className='border p-3 rounded-md' type="password" placeholder="Password*"/>
                <button className='w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700'>Submit</button>
                <h4 className="text-sm text-gray-600">ALREADY HAVE AN ACCOUNT? 
                    <Link className="text-blue-500 font-semibold" to='/login'>LOGIN</Link>
                </h4>
                </form>
            </div>



              

        </div>
    );
}

export default Register;