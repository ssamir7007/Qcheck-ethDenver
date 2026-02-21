"use client"
import Image from "next/image";
import React, { useEffect } from "react";
import Container from "./container";
import trust from '../../public/trust.jpeg';
import AOS from 'aos';
import 'aos/dist/aos.css';

const WhatsWeDO = () => {
    useEffect(() => {
        AOS.init();
    }, []);

    return (
        <Container>
            {/* Heading */}
            <div className="text-center m-auto items-center" id="industries">
                <p className="font-bold text-4xl" data-aos="fade-up" data-aos-duration="900">
                    <span className="text-purple-500">Tamper-proof </span> supply chain audit trail
                </p>
                <p className="w-[50%] text-center my-6 text-base items-center m-auto" data-aos="fade-up" data-aos-duration="1000">
                   When a manufacturer creates a product, a unique QR code is generated and permanently recorded on Ethereum. Every step in the supply chain updates the blockchain record, creating a public audit trail that cannot be altered.
                </p>
            </div>
            <div className="flex flex-col md:flex-row gap-14 items-center justify-center">


                {/* Three Divs */}
                <div className="flex flex-col w-full md:w-[32%] mt-14 gap-4">
                    <div className="flex flex-col justify-between w-full h-full bg-gray-100 shadow-xl text-black px-14 rounded-2xl py-14 dark:bg-trueGray-800" data-aos="fade-right">
                        <p className="text-xl font-serif leading-normal flex">
                            <p className="justify-center flex items-center">Each medicine batch is registered on-chain through a Solidity smart contract. Verify authenticity by scanning the QR code — data lives on Ethereum forever.</p>
                        </p>
                    </div>
                    <div className="flex flex-col justify-between w-full h-full bg-gray-100 shadow-xl text-black px-14 rounded-2xl py-14 dark:bg-trueGray-800" data-aos="fade-right">
                        <p className="text-xl font-serif leading-normal flex">
                            <p className="justify-center flex items-center">Protein and supplement industries need trust. QCheck brings blockchain-backed verification so consumers can confirm products are genuine at every step.</p>
                        </p>
                    </div>

                </div>

                {/* Image */}
                <div className="flex-shrink-0 overflow-hidden rounded-full">
                    <Image
                        src={trust}
                        width={500}
                        height={400}
                    />
                </div>
            </div>
        </Container>
    );
}

export default WhatsWeDO;