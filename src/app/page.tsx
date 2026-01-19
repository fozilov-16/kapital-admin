"use client";

import React from "react";
import { Input } from "antd";
import { Crown } from "lucide-react";
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col w-[500px] h-[460px] p-[40px] gap-[28px]">
        
        <div className="flex items-center gap-[6px]">
          <Crown className="text-yellow-500" />
          <h1 className="text-[28px] font-semibold">КАПИТАЛ-Т</h1>
        </div>

        <div className="flex flex-col gap-[20px]">
          <Input placeholder="User Name" />

          <Input.Password
            placeholder="Password"
            iconRender={(visible) =>
              visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
            }
          />
        </div>

        <button
        className="w-full h-[52px] bg-[#FFA900] text-white font-semibold
        rounded-[100px] cursor-pointer hover:opacity-90 transition">
          Войти
        </button>
      </div>
    </div>
  );
}
