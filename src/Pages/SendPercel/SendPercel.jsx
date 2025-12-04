import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useAuth from '../../Hooks/useAuth';

const SendPercel = () => {
    const {register , handleSubmit, control } = useForm();
    const {user} = useAuth();
    const axiosSecure = useAxiosSecure();
    const serviceCenters = useLoaderData();
    const regionsDuplicate = serviceCenters.map(c => c.region);
    const regions = [...new Set(regionsDuplicate)];
    const senderRegion = useWatch({control, name:'senderRegion'});
    const recieverRegion = useWatch({control, name:'recieverRegion'});

    const districtsByRegion = (region) =>{
        const regionsDistrict = serviceCenters.filter (c => c.region === region);
        const district = regionsDistrict.map(d => d.district);
        return district
    }

    const handleSendParcel = (data) =>{
        
        const isDocument = data.parcelType === "document" ;
        const isSameDistrict = data.senderDistrict === data.recieverDistrict;
        const parcelWeight = parseFloat(data.parcelWeight)
        let cost = 0 ;
        
        if (isDocument) {
            cost = isSameDistrict ? 60 : 80 ; 
            
        } else {
            if (parcelWeight < 3 ) {
                cost = isSameDistrict ? 110 : 150 ;
            } else {
                const minCharge = isSameDistrict ? 110 : 150 ;
                const extraWeight = parcelWeight - 3 ;
                const extraCharge = isSameDistrict ? extraWeight * 40 : extraWeight * 40 + 40 ;
                cost = minCharge + extraCharge ;
            }
        }
        
        Swal.fire({
            title: "Agree with the cost?",
            text: `You will be charged ${cost} taka!`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, take it!"
            }).then((result) => {
            if (result.isConfirmed) {

                // save the parcel into the database
                axiosSecure.post('/parcels', data)
                .then((res) =>{
                    console.log('after saving the parcel' , res.data);
                })

                // Swal.fire({
                // title: "Confirm!",
                // text: "Your order has been Confirm.",
                // icon: "success"
                // });
            }
        });

        


    }
    return (
        <div>
            <h2 className="text-3xl font-bold">
                Send a Parcel
            </h2>
            <form onSubmit={handleSubmit(handleSendParcel)} className='mt-12 p-4 text-black'>
                {/* document */}
                <div>
                    <label className='label mr-4'>
                        <input type="radio" name="document" {...register('parcelType')} value={'document'} className="radio" defaultChecked />
                        Document
                    </label>
                    <label className='label'>
                        <input type="radio" name="non-document" {...register('parcelType')} value={'non-document'} className="radio" />
                        Non-Document
                    </label>
                </div>

                {/* percel */}
                <div className='grid grid-cols-1 mt-5 md:grid-cols-2 gap-12'>
                    <fieldset className="fieldset">
                        <label className="label">Parcel Name</label>
                        <input type="text" {...register('parcelName')} className="input w-full" placeholder="Parcel Name" />
                        
                    </fieldset>
                    <fieldset className="fieldset">
                        <label className="label">Parcel Weight</label>
                        <input type="Number" {...register('parcelWeight')} className="input w-full" placeholder="Parcel Weight" />
                        
                    </fieldset>
                    
                </div>

                {/* two column */}
                <div className='flex flex-col md:flex-row justify-between items-center gap-12'>
                    {/* sender */}

                    <div className='w-full'>
                        <h4 className="text-2xl font-semibold">Sender Details</h4>
                        <fieldset className="fieldset">
                            {/* name */}
                            <label className="label mt-4">Sender Name</label>
                            <input type="text" {...register('senderName')} defaultValue={user?.displayName} className="input w-full" placeholder="Sender Name" />
                            {/* Email */}
                            <label className="label mt-4">Sender Email</label>
                            <input type="text" {...register('senderEmail')} defaultValue={user?.email} className="input w-full" placeholder="Sender Email" />
                            {/* phone */}
                            <label className="label mt-4">Sender Phone</label>
                            <input type="text" {...register('senderPhone')} className="input w-full" placeholder="Sender Phone" />
                            {/* Region */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Sender Regions</legend>
                                <select {...register('senderRegion')} defaultValue="Pick a region" className="select w-full">
                                    <option disabled={true}>Pick a region</option>
                                    {
                                        regions.map((r, i) => <option key={i} value={r}>{r}</option> )
                                    }
                                </select>
                                
                            </fieldset>
                            {/* District */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Sender District</legend>
                                <select {...register('senderDistrict')} defaultValue="Pick a District" className="select w-full">
                                    <option disabled={true}>Pick a District</option>
                                    {
                                        districtsByRegion(senderRegion).map((r, i) => <option key={i} value={r}>{r}</option> )
                                    }
                                </select>
                                
                            </fieldset>
                            {/* address */}
                            <label className="label mt-4">Sender Address</label>
                            <input type="text" {...register('senderAddress')} className="input w-full" placeholder="Sender Address" />
                            {/* <textarea className='textarea mt-4 w-full' {...register('senderMessage')} placeholder='Message'></textarea> */}
                            
                        </fieldset>

                    </div>
                    {/* reciever */}
                    <div className='w-full'>
                        <h4 className="text-2xl font-semibold">Reciever Details</h4>
                        <fieldset className="fieldset">
                            {/* name */}
                            <label className="label mt-4">Reciever Name</label>
                            <input type="text" {...register('recieverName')} className="input w-full" placeholder="Reciever Name" />
                            {/* Email */}
                            <label className="label mt-4">Reciever Email</label>
                            <input type="text" {...register('recieverEmail')} className="input w-full" placeholder="Reciever Email" />
                            {/* phone */}
                            <label className="label mt-4">Reciever Phone</label>
                            <input type="text" {...register('recieverPhone')} className="input w-full" placeholder="Reciever Phone" />

                            {/* Region */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Reciever Regions</legend>
                                <select {...register('recieverRegion')} defaultValue="Pick a region" className="select w-full">
                                    <option disabled={true}>Pick a region</option>
                                    {
                                        regions.map((r, i) => <option key={i} value={r}>{r}</option> )
                                    }
                                </select>
                                
                            </fieldset>
                            {/* District */}
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Reciever District</legend>
                                <select {...register('recieverDistrict')} defaultValue="Pick a District" className="select w-full">
                                    <option disabled={true}>Pick a District</option>
                                    {
                                        districtsByRegion(recieverRegion).map((r, i) => <option key={i} value={r}>{r}</option> )
                                    }
                                </select>
                                
                            </fieldset>
                            {/* address */}
                            <label className="label mt-4">Reciever Address</label>
                            <input type="text" {...register('recieverAddress')} className="input w-full" placeholder="Reciever Address" />
                            
                            {/* <textarea className='textarea mt-4 w-full' {...register('recieverMessage')} placeholder='Message'></textarea> */}
                            
                        </fieldset>

                    </div>

                </div>
                <input type="submit" className='btn btn-primary text-black' value="Send Percel" />
            </form>
        </div>
    );
};

export default SendPercel;
