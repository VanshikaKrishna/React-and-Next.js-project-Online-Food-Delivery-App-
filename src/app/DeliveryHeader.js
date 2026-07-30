"use client"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const DeliveryHeader = (props) => {

    return (
        <div className="header-wrapper">
            <div className="logo">
                <img
                    style={{ width: 100 }}
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEwjxMyA0h7jPtwarVPkSXqlN6oQQfLJHDsVdXtp1uRA&amp;s=10"
                    alt="Restaurant Logo"
                />
            </div>
            <ul>
                <li>
                    <Link href="/">Home</Link>
                </li>
            </ul>
        </div>
    );
};

export default DeliveryHeader;
