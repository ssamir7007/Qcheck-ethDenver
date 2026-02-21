"use client"
import * as Constants from "@/Utils/config";
import { getDemoProduct } from "@/Utils/demoStorage";
import { ethers } from 'ethers';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function FetchDataofProduct() {
    const [data, setData] = useState(null);
    const [query, setQuery] = useState('');

    async function fetchProduct(productid) {
        if (!productid) return;
        try {
            const demoProduct = getDemoProduct(productid);
            if (demoProduct) {
                setData([
                    demoProduct.productName,
                    demoProduct.batchNumber,
                    demoProduct.manufacturer,
                    demoProduct.Temperature,
                ]);
                toast.success("Product verified successfully");
                return;
            }

            const provider = new ethers.JsonRpcProvider(Constants.API_URL);
            const contractInstance = new ethers.Contract(Constants.contractAddress, Constants.contractAbi, provider);
            const result = await contractInstance.getProductHistory(productid);
            setData([result[0], result[1], result[2], result[3]]);
            toast.success("Product verified from Ethereum blockchain");
        } catch (err) {
            toast.error("Product is not registered/cannot be found");
            setData([]);
        }
    }
  const hasProduct = data && data.length === 4 && data[0];

  return (
    <>
    <ToastContainer/>
    <div className='h-screen bg-gray-100 flex flex-col justify-center space-between'>
        <div className='p-2 bg-white w-auto  flex flex-row justify-center space-between mx-auto gap-5'>
    <input type="text" value={query} onChange={(e)=>setQuery(e.target.value)} className='w-[400px]  p-2 mx-auto pt-3 pb-2 border-2 border-black border-rounded-lg appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto p-1 outline-none font-medium ' placeholder='Product ID'></input>
    <button onClick={()=>fetchProduct(query)} className='p-2 w-[230px] mx-auto  text-white font-medium rounded-lg bg-purple-700  active:text-3xl text-2xl'>Verify product</button>
    </div>

    {hasProduct && (
    <div className="px-4 py-8 mx-auto max-w-2xl">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="bg-white rounded-lg px-6 py-3 border-2 border-indigo-200 sm:col-span-2">
          <p className="text-sm text-gray-500">Product ID</p>
          <p className="text-xl font-bold text-indigo-600">{query}</p>
        </div>
        <div className="bg-white rounded-lg px-6 py-3 border-2 border-indigo-200">
          <p className="text-sm text-gray-500">Product Name</p>
          <p className="text-xl font-bold text-indigo-600">{data[0]}</p>
        </div>
        <div className="bg-white rounded-lg px-6 py-3 border-2 border-indigo-200">
          <p className="text-sm text-gray-500">Batch Number</p>
          <p className="text-xl font-bold text-indigo-600">{data[1]}</p>
        </div>
        <div className="bg-white rounded-lg px-6 py-3 border-2 border-indigo-200">
          <p className="text-sm text-gray-500">Manufacturer</p>
          <p className="text-xl font-bold text-indigo-600">{data[2]}</p>
        </div>
        <div className="bg-white rounded-lg px-6 py-3 border-2 border-indigo-200">
          <p className="text-sm text-gray-500">Temperature</p>
          <p className="text-xl font-bold text-indigo-600">{data[3]}</p>
        </div>
      </div>
    </div>
    )}

    {!hasProduct && data !== null && (
      <p className="text-center text-gray-600">Enter a product ID and click Verify.</p>
    )}
    </div>
    </>
  )
}

export default FetchDataofProduct