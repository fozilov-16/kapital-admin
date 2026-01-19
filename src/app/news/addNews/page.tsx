"use client";

import { Input, DatePicker } from "antd";
import type { DatePickerProps } from "antd";
import { CircleChevronLeft, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";
import { useAddNewsMutation } from "../../api/api";

type FormValues = {
  title: string;
  desc: string;
  date: string;
};

const AddNews = () => {
  const router = useRouter();
  const [photo, setPhoto] = useState<File | null>(null);
  const [addNews, { isLoading }] = useAddNewsMutation();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>();

  const onDateChange: DatePickerProps["onChange"] = (_, dateString) => {
    setValue("date", dateString);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const onSubmit = async (data: FormValues) => {
    await addNews({
      title: data.title,
      desc: data.desc,
      date: data.date || dayjs().format("DD.MM.YYYY"),
      status: true,
      img: photo ? photo.name : "",
    }).unwrap();

    reset();
    setPhoto(null);
    router.push("/news");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-screen flex flex-col items-center justify-center gap-[28px] px-[100px]"
    >
      <div
        className="flex items-center gap-[28px] cursor-pointer ml-[-210px]"
        onClick={() => router.back()}
      >
        <CircleChevronLeft className="text-[#FFA900] w-[40px] h-[40px]" />
        <h1 className="text-[36px] font-[700] text-[#111827]">
          Добавить новость
        </h1>
      </div>

      <div className="flex flex-col gap-[28px] w-[600px]">
        <Input
          placeholder="Название"
          {...register("title", { required: "Введите название" })}
          status={errors.title ? "error" : ""}
          className="w-[600px] h-[54px]"
        />

        <Input.TextArea
          placeholder="Краткое описание"
          {...register("desc", { required: "Введите описание" })}
          status={errors.desc ? "error" : ""}
          className="w-[600px] h-[104px]"
        />

        <DatePicker
          onChange={onDateChange}
          className="w-[600px]"
          placeholder="Выберите дату"
        />
      </div>

      <div
        onClick={() => document.getElementById("fileInput")?.click()}
        className="w-[600px] h-[360px] rounded-[28px] border border-[#F4F4F5] bg-[#F9FAFB]
        flex flex-col items-center justify-center gap-[16px] cursor-pointer"
      >
        <Download className="w-[52px] h-[52px] text-[#FFA900]" />

        <div className="text-center">
          <h1 className="text-[#111827] text-[24px] font-[800]">
            Загрузить фото
          </h1>
          <p className="text-[#6B7280] text-[16px]">
            Размер файла не более 5 МБ
          </p>

          {photo && (
            <p className="mt-2 text-green-600">
              Выбран файл: {photo.name}
            </p>
          )}
        </div>

        <input
          id="fileInput"
          type="file"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
      </div>

      <div className="flex items-center gap-[16px]">
        <button
          type="submit"
          disabled={isLoading}
          className="w-[292px] h-[52px] bg-[#FFA900] rounded-[28px]
          font-semibold text-white cursor-pointer"
        >
          Сохранить
        </button>

        <button
          type="button"
          onClick={() => router.back()}
          className="w-[292px] h-[52px] border border-[#FFA900]
          rounded-[28px] text-[#FFA900] font-semibold cursor-pointer"
        >
          Отмена
        </button>
      </div>
    </form>
  );
};

export default AddNews;
