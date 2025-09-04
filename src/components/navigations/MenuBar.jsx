import React from 'react';
import { useState } from "react";
import { ethers } from "ethers";
import './MenuBar.css'


const MenuBar = () => {
    const [account, setAccount] = useState(null);

    const connectWallet = async () => {
      if (window.ethereum) {
        try {
          // Request account access if needed
          const provider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await provider.send("eth_requestAccounts", []);
          setAccount(accounts[0]);
        } catch (error) {
          console.error("User rejected connection", error);
        }
      } else {
        alert("MetaMask not found! Please install it.");
      }
    };

    return (
        <nav className="header">
            <div className="nav-wrapper">
                <a className="logo" href='/'>
                    <img src="/logo.png" alt="Logo" width="170px"/>               
                    <span style={{ marginLeft: "-50px", color: "#0047AB", fontWeight: "bold", fontSize: "34px" }}>RoyalCity</span>
                </a>
                <input className="menu-btn" type="checkbox" id="menu-btn"/>
                <label className="menu-icon" htmlFor="menu-btn"><span className="navicon"></span></label>

                <ul className="menu">
                    <li><a href="/About">About</a></li>
                    <li><a href="/MarketPlace">MarketPlace</a></li>
                    <li><a href="/FAQ">FAQ</a></li>
                    <li><button className='button' onClick={connectWallet}>Connect</button></li>                
                </ul>
            </div>
        </nav>
    )
}

export default MenuBar;
