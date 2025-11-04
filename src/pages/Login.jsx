import React from 'react';
import { FaEyeSlash } from 'react-icons/fa';

import logoSiap from '../assets/Logo SIAP.png';

const Login = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 md:flex-row">
      
      {/* ============================================== */}
      {/* ===== BAGIAN KIRI (BRANDING) ===== */}
      {/* ============================================== */}
      {/*
        - Tampilan Mobile (default): 
          flex-col, p-8, bg-gray-900, rounded-b-[40px]
        - Tampilan Desktop (md:):
          flex-col, w-1/2, p-12, rounded-b-none
      */}
      <div 
        className="flex flex-col items-center justify-center p-8 text-center bg-gray-900 rounded-b-[40px] shadow-lg z-10 
                   md:w-1/2 md:p-12 md:rounded-b-none md:min-h-screen"
      >
        <img 
          src={logoSiap} 
          alt="SIAP Logo" 
          className="w-24 h-24 mb-4 md:w-100 md:h-100" 
        />
      </div>

      {/* ============================================== */}
      {/* ===== BAGIAN KANAN (FORM LOGIN) ===== */}
      {/* ============================================== */}
      {/*
        - Tampilan Mobile (default): 
          p-8, -mt-10 (menumpuk), bg-white, rounded-t-[30px]
        - Tampilan Desktop (md:):
          w-1/2, p-12, mt-0 (normal), bg-gray-100, rounded-t-none
      */}
      <div 
        className="flex flex-col p-8 -mt-10 
                   md:w-1/2 md:mt-0 md:p-12 md:justify-center md:bg-gray-100"
      > 
        {/* Container form
          - Mobile: p-8, bg-white, rounded-t-[30px]
          - Desktop: p-12, bg-white, rounded-2xl (bikin jadi kartu)
        */}
        <div className="p-8 bg-white rounded-t-[30px] shadow-2xl md:p-12 md:rounded-2xl">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            LOGIN
          </h2>

          <form className="flex flex-col space-y-5">
            
            {/* --- Input Username --- */}
            <div>
              <label className="block ml-4 text-sm font-medium text-gray-600">
                USERNAME
              </label>
              <input
                type="text"
                defaultValue="BAU"
                className="w-full px-4 py-3 mt-1 text-center bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* --- Input Password --- */}
            <div>
              <label className="block ml-4 text-sm font-medium text-gray-600">
                PASSWORD
              </label>
              <div className="relative flex items-center mt-1">
                <input
                  type="password"
                  className="w-full px-4 py-3 text-center bg-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                />
                </div>
            </div>

            {/* --- Tombol Masuk --- */}
            <button
              type="submit"
              className="w-full px-4 py-3 mt-6 font-bold text-white bg-gray-900 rounded-xl hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              MASUK
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;