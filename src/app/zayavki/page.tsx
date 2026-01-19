"use client";

import { useEffect, useState } from "react";
import { Table, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DownloadOutlined } from "@ant-design/icons";

type Item = {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  company: string;
  date: string;
};

type ApiItem = {
  vacancies?: Item[];
  partnership?: Item[];
};

export default function Page() {
  const [type, setType] = useState<"vacancies" | "partnership">("vacancies");
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    
  }, []);

  const columns: ColumnsType<Item> = [
    { title: "ФИО", dataIndex: "fullName" },
    { title: "Телефон", dataIndex: "phone" },
    { title: "Email", dataIndex: "email" },
    { title: "Название компании", dataIndex: "company" },
    { title: "Дата", dataIndex: "date" },
    {
      title: "Предложение",
      render: () => (
        <Button
          type="primary"
          shape="circle"
          icon={<DownloadOutlined />}
          className="bg-yellow-400 hover:bg-yellow-500"
        />
      ),
    },
  ];

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">Заявки</h1>

        <div className="flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setType("partnership")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              type === "partnership" ? "bg-white" : "text-gray-500"
            }`}
          >
            На партнёрство
          </button>
          <button
            onClick={() => setType("vacancies")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              type === "vacancies" ? "bg-white" : "text-gray-500"
            }`}
          >
            На вакансии
          </button>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={data.map((item) => ({ ...item, key: item.id }))}
        loading={loading}
        pagination={{ pageSize: 6 }}
        className="rounded-xl overflow-hidden"
      />
    </div>
  );
}
