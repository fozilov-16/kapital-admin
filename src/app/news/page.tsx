"use client";

import { EyeOff, SquarePen, Trash } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  useGetNewsQuery,
  useDeleteNewsMutation,
  useEditNewsMutation,
} from "../api/api";

const News = () => {
  const { data = [], isLoading, isError } = useGetNewsQuery();
  const [deleteNews] = useDeleteNewsMutation();
  const [editNews] = useEditNewsMutation();

  if (isLoading) return <p className="p-10">Loading...</p>;
  if (isError) return <p className="p-10">Error</p>;

  const toggleStatus = async (id: number, status: boolean) => {
    await editNews({
      id,
      body: { status: !status },
    }).unwrap();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить новость?")) return;
    await deleteNews(id).unwrap();
  };

  return (
    <div className="flex flex-col gap-[28px] pt-[28px] pb-[28px] pl-[100px] pr-[28px]">
      <div className="flex items-center justify-between w-[1240px]">
        <h1 className="text-[36px] font-bold text-[#111827]">Новости</h1>

        <Link href="/news/addNews">
          <button className="w-[138px] h-[52px] bg-[#FFA900] text-white font-semibold rounded-[100px]">
            Добавить
          </button>
        </Link>
      </div>

      <div className="w-[100px] h-[4px] bg-[#FFA900]" />

      <div className="flex gap-[28px] flex-wrap">
        {data.map((item) => (
          <div
            key={item.id}
            className="w-[395px] h-[422px] rounded-[28px] border border-[#E5E7EB] p-[8px]"
          >
            <img
              src={item.img || "/img.jpg"}
              alt={item.title}
              className="w-[379px] h-[250px] rounded-[20px] object-cover"
            />

            <div className="pt-[16px] px-[12px] flex flex-col gap-[12px]">
              <div>
                <h1 className="font-bold text-[20px]">{item.title}</h1>
                <p className="text-[14px] text-[#4B5563]">{item.desc}</p>
              </div>

              <div className="flex items-center justify-between">
                <h1 className="text-[#FFA900] font-semibold">Подробнее</h1>

                <div className="flex items-center gap-[12px]">
                  <Trash
                    onClick={() => handleDelete(item.id)}
                    className="cursor-pointer text-[#9CA3AF]"
                  />

                  <Link href={`/news/edit/${item.id}`}>
                    <div className="flex items-center justify-center border rounded-[28px] border-[#FFE6B6] w-[40px] h-[40px]">
                      <SquarePen className="text-[#FFA900] w-[20px] h-[20px]" />
                    </div>
                  </Link>

                  <div
                    onClick={() => toggleStatus(item.id, item.status)}
                    className="flex items-center justify-center border rounded-[28px] border-[#FFE6B6] w-[40px] h-[40px] cursor-pointer"
                  >
                    <EyeOff
                      className={`w-[20px] h-[20px] ${
                        item.status ? "text-[#FFA900]" : "text-gray-400"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
