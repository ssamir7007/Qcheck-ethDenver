"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ethers } from "ethers";
import * as Constants from "@/Utils/config";
import { saveDemoProduct } from "@/Utils/demoStorage";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddDryProduct() {
  const [data, setData] = useState([]);
  const [QR, setQR] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoMode, setDemoMode] = useState(true);

  async function finalUpload(formData) {
    const {
      productId,
      productName,
      batchNumber,
      manufacturer,
      manufacturingDate,
      expirationDate,
      Temperature,
    } = formData;

    if (demoMode) {
      toast.info("Recording...");
      await new Promise((r) => setTimeout(r, 1500));
      saveDemoProduct(formData);
      toast.success("Product registered successfully!");
      return;
    }

    if (!window.ethereum) {
      toast.error("Please install MetaMask to register products on Ethereum");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contractInstance = new ethers.Contract(
      Constants.contractAddress,
      Constants.contractAbi,
      signer
    );

    try {
      toast.info("Confirm transaction in MetaMask to record on Ethereum...");
      const tx = await contractInstance.addProduct(
        productId,
        productName,
        batchNumber,
        manufacturingDate,
        expirationDate,
        Temperature
      );
      const receipt = await tx.wait();
      toast.success("Product recorded on Ethereum! TX: " + receipt.hash.slice(0, 10) + "...");
    } catch (err) {
      console.error(err);
      toast.error(err.reason || "Transaction failed. Please try again.");
      throw err;
    }
  }

  return (
    <>
      <ToastContainer />
      <div className="mx-auto bg-gray-100  h-auto p-4">
        {/* fdsafsdkjfskdbf  */}

        {
          QR ? (
            <div className="flex flex-col mx-auto items-center">
              <h1 className="text-center font-bold mx-auto text-3xl pt-3">
                Your QR Code
              </h1>
              <div className="bg-white rounded-lg px-6 py-3 mb-3 border-2 border-indigo-200">
                <p className="text-sm text-gray-500">Product ID for verification</p>
                <p className="text-2xl font-bold text-indigo-600">{data.productId}</p>
                <p className="text-xs text-gray-400 mt-1">Use this ID on the Verify Product page</p>
              </div>
              <img src={QR} className="mx-auto" alt="Product QR code" />
              <p className="text-sm text-gray-600 mt-2">
                Scan to verify. Or{" "}
                <Link href={`/verifycode/${data.productId}`} className="text-indigo-600 hover:underline">
                  verify now →
                </Link>
              </p>
            </div>
          ) : (
            <></>
          )
        }
        <br />

        <Formik
          initialValues={{
            productId: "1001",
            productName: "",
            batchNumber: "",
            manufacturer: "",
            manufacturingDate: "",
            expirationDate: "",
            Temperature: "",
          }}
          validationSchema={Yup.object({
            productId: Yup.string()
              .matches(/^[1-9][0-9]*$/, "Enter a positive number (e.g. 1, 1001)")
              .required("Product ID is required for verification"),
            productName: Yup.string().required("Required !"),
            batchNumber: Yup.string().required("Required !"),
            manufacturer: Yup.string().required("Required !"),
            manufacturingDate: Yup.string().required("Required !"),
            expirationDate: Yup.string().required("Required !"),
            Temperature: Yup.string().required("Required !"),
          })}
          onSubmit={async (values) => {
            setIsSubmitting(true);
            try {
              const newValues = { ...values, productId: parseInt(values.productId, 10) || values.productId };
              setData(newValues);
              await finalUpload(newValues);

              const productId = newValues.productId;
              const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
              const url = `${baseUrl}/verifycode/${productId}`;
              const qrurl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(url)}`;
              setQR(qrurl);
            } finally {
              setIsSubmitting(false);
            }
          }}
        >

          <Form className="mx-auto flex w-[450px] rounded-lg shadow-xl  flex-col bg-white text-black ">
            <h1 className="text-center font-bold mx-auto text-3xl pt-3">
              Register Product on Ethereum
            </h1>
            <p className="text-center text-sm text-gray-500 px-4 mt-1">
              {demoMode
                ? "Demo mode — no ETH required. Simulates blockchain registration."
                : "Permanently records this batch on-chain. A unique QR code will be generated."}
            </p>
            <label className="flex items-center justify-center gap-2 mt-3 cursor-pointer">
              <input
                type="checkbox"
                checked={demoMode}
                onChange={(e) => setDemoMode(e.target.checked)}
                className="rounded"
              />
              <span className="text-sm text-gray-600">Demo mode (no MetaMask / no ETH)</span>
            </label>
            {/* productid  */}
            <div className="p-3 flex flex-col mx-auto ">
              <label className="text-sm font-medium text-gray-600 mb-1">Product ID *</label>
              <Field
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                className="pt-3 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 border-gray-200 mx-auto p-1 outline-none font-medium w-full focus:outline-none focus:ring-0 focus:border-black"
                name="productId"
                placeholder="e.g. 1001 (use this to verify later)"
              />
              <ErrorMessage
                name="productId"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* product name  */}
            <div className="p-3 flex flex-col mx-auto ">
              {/* <label className='font-medium'>productName:</label> */}
              <Field
                type="text"
                className="pt-3 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto p-1 font-medium "
                name="productName"
                placeholder="ProductName"
              />
              <ErrorMessage
                name="productName"
                component="div"
                className="error"
              />
            </div>

            {/* batchnumber  */}
            <div className="py-3 flex flex-col mx-auto">
              {/* <label className='font-medium'>batchNumber:</label> */}
              <Field
                type="text"
                className=" pt-3 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto p-1 font-medium  "
                name="batchNumber"
                placeholder="batchNumber"
              />
              <ErrorMessage
                name="batchNumber"
                component="div"
                className="error"
              />
            </div>

            <div className="p-3 flex flex-col mx-auto">
              {/* <label className='font-medium'> manufacturer:</label> */}
              <Field
                type="text"
                className="pt-3 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto p-1 font-medium "
                name="manufacturer"
                placeholder="manufacturer"
              />
              <ErrorMessage
                name="manufacturer"
                component="div"
                className="error"
              />
            </div>

            {/* manufacturer date  */}
            <div className="p-3 flex flex-col mx-auto h-[100px]">
              {/* <label className='font-medium'>manufacturingDate:</label> */}
              <Field
                type="text"
                className="pt-3 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto  p-1 font-medium "
                name="manufacturingDate"
                placeholder="manufacturingDate"
              />
              <ErrorMessage
                name="manufacturingDate"
                component="div"
                className="error"
              />
            </div>

            {/* expiration date  */}
            <div className="p-3 flex flex-col mx-auto">
              {/* <label className='font-medium'> expirationDate:</label> */}
              <Field
                type="text"
                className="pt-1 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto outline-none p-1 font-medium  "
                name="expirationDate"
                placeholder="expirationDate"
              />
              <ErrorMessage
                name="expirationDate"
                component="div"
                className="error"
              />
            </div>

            {/* Temperature */}
            <div className="p-3 flex flex-col mx-auto">
              {/* <label className='font-medium'> Temperature:</label> */}
              <Field
                type="text"
                className="pt-3 pb-2 block w-[330px] px-0 mt-0 bg-transparent border-0 border-b-2 appearance-none focus:outline-none focus:ring-0 focus:border-black border-gray-200 mx-auto p-1 font-medium"
                name="Temperature"
                placeholder="Temperature"
              />
              <ErrorMessage
                name="Temperature"
                component="div"
                className="error"
              />
            </div>

            {/* this code is for remarks and a string value will be stored in the file upload thing that file upload thing is not working so i have commented it out actually that file is working but the thing is that file will never be used  */}

            {/* <div className='p-3 flex flex-col mx-auto bg-blue-300'>
            <label className='font-medium'>Upload File:</label>
            <input type="file" onChange={handleFileChange} name="file" />
          </div> */}

            <button
              type="submit"
              disabled={isSubmitting}
              className="p-2 w-[330px] mx-auto text-white font-medium rounded-lg mt-2 bg-purple-700 mb-5 hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting
                ? "Recording..."
                : "Register Product"}
            </button>
          </Form>
        </Formik>
      </div>
    </>
  );
}

export default AddDryProduct;
