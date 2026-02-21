"use client";
import * as Constants from "@/Utils/config";
import { getDemoProduct } from "@/Utils/demoStorage";
import { ethers } from "ethers";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Image from "next/image";
import { useParams } from "next/navigation";

const Page = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [query, setQuery] = useState(id || "0");
  const [loading, setLoading] = useState(true);
  async function fetchProduct(productid) {
    if (!productid) return;
    setLoading(true);
    try {
      const demoProduct = getDemoProduct(productid);
      if (demoProduct) {
        await new Promise((r) => setTimeout(r, 800));
        setData([
          demoProduct.productName,
          demoProduct.batchNumber,
          demoProduct.manufacturer,
          demoProduct.Temperature,
        ]);
        toast.success("Product verified successfully");
        setLoading(false);
        return;
      }

      const provider = new ethers.JsonRpcProvider(Constants.API_URL);
      const contractInstance = new ethers.Contract(
        Constants.contractAddress,
        Constants.contractAbi,
        provider
      );
      const result = await contractInstance.getProductHistory(productid);
      setData([result[0], result[1], result[2], result[3]]);
      toast.success("Product verified from Ethereum blockchain");
    } catch (err) {
      toast.error("Product is not registered/cannot be found");
      setData([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) fetchProduct(id);
    else setLoading(false);
  }, [id]);
  if (loading) {
    return (
      <div className="h-screen bg-gray-100 flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Verifying from Ethereum blockchain...</p>
        </div>
      </div>
    );
  }

  if (data && data.length === 4 && data[0]) {
    return (
      <>
        <ToastContainer />
        <div className="h-screen bg-gray-100 flex flex-col justify-center space-between">
          <div className="p-2 bg-white w-auto  flex flex-row justify-center space-between mx-auto gap-5">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-[400px]  p-2 mx-auto pt-3 pb-2 border-2 border-black border-rounded-lg appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto p-1 outline-none font-medium "
              placeholder="Product ID"
            />
            <button
              onClick={() => fetchProduct(query)}
              className="p-2 w-[230px] mx-auto  text-white font-medium rounded-lg bg-purple-700  active:text-3xl text-2xl"
            >
              Fetch product
            </button>
          </div>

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
          <p className="text-center text-sm text-gray-500 -mt-4">
            ✓ Verified
          </p>
        </div>
      </>
    );
  }

  return (
    <div className="h-[90vh] flex justify-center items-center m-auto flex-col">
      <Image
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgY6bZ4w9Lhugtn1bOnhq8P7cvovowVDW-rg&s"
        alt="Product is not registered"
        width={300}
        height={300}
      />
      <h1 className="text-center text-red-600 text-2xl font-bold mt-4">
        Product is not registered/cannot be found
      </h1>
      <p className="text-gray-600 mt-2 text-center max-w-md">
        This product ID is not registered. Scan a valid QR code or enter a registered product ID.
      </p>
      <div className="mt-6 flex gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-64 p-2 border-2 border-gray-300 rounded-lg"
          placeholder="Enter Product ID"
        />
        <button
          onClick={() => fetchProduct(query)}
          className="p-2 px-4 bg-purple-700 text-white font-medium rounded-lg hover:bg-purple-600"
        >
          Verify Again
        </button>
      </div>
    </div>
  );
};

export default Page;
