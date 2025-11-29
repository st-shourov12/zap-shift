import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from './SocialLogin/SocialLogin';
import axios from 'axios';

const Register = () => {
    const {register, handleSubmit, formState :{errors} } = useForm();
    const {registerUser, updateUserProfile} = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleRegistration  = (data) =>{
        console.log(data);
        const imgfile = data.photo[0];
        registerUser(data.email , data.password)
        .then(result =>{
            console.log(result.user);

            // 1. store the image in formdata
            const formData = new FormData();
            formData.append('image', imgfile);

            // 2.send and get the photourl
            axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host}`, formData)
            .then(res =>{console.log('after image upload', res.data.data.url)
                // 3. update the profile in firebase
                const userProfile = {
                displayName : data.name,
                photoURL : res.data.data.url
                }
                updateUserProfile(userProfile)
                .then(() => {console.log('user profile updated');})
                .catch()
            })

            navigate(location?.state || '/')

        }).catch(err =>{
            console.log(err.message)
        })


    }

    return (
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl"> 
            
            <form onSubmit={handleSubmit(handleRegistration)} className="card-body">
                <fieldset className="fieldset" >
                    {/* name  */}
                    <label className="label">Name</label>
                    <input type="text" {...register('name', {required: true})} className="input" placeholder="name" />
                    {
                        errors.name?.type === 'required' && <p className="text-red-500">Name is required</p>
                    }
                    {/* photo */}
                    <label className="label">Photo</label>
                    <input type="file" {...register('photo', {required: true})} className="file-input" placeholder="photo" />
                    {
                        errors.photo?.type === 'required' && <p className="text-red-500">Photo is required</p>
                    }
                    {/* email */}
                    <label className="label">Email</label>
                    <input type="email" {...register('email', {required: true})} className="input" placeholder="Email" />
                    {
                        errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>
                    }

                    {/* password */}
                    <label className="label">Password</label>
                    <input 
                        type="password" 
                        {...register('password' , 
                            {
                                required: true , 
                                minLength: 6, 
                                
                            }
                        )} 
                        className="input" placeholder="Password" 
                    />
                    {
                        errors.password?.type === 'required' && <p className="text-red-500">Password is required</p>
                    }
                    {
                        errors.password?.type === 'minLength' && <p className="text-red-500">Password must be in 6 charecter</p>
                    }
                    <button type='submit' className="btn btn-neutral mt-4">Register</button>
                    <div><Link state={location.state} to={'/login'} className="link link-hover">Already Have an account?</Link></div>
                </fieldset>
            </form>
            <SocialLogin></SocialLogin>
            
        </div>
    );
};

export default Register;