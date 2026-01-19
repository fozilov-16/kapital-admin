"use client";

import { EyeOff, MapPin, SquarePen, Trash } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { useAddVacanciesMutation, useDeleteVacanciesMutation, useEditVacanciesMutation, useGetVacanciesQuery} from '../api/api'

const Vacancies = () => {
  const { data = [], isLoading, isError } = useGetVacanciesQuery();
  const [deleteVacancy] = useDeleteVacanciesMutation();
  const [editVacancy] = useEditVacanciesMutation();

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить вакансию?")) return;
    await deleteVacancy(id).unwrap();
  };

  const toggleStatus = async (vac: typeof data[number]) => {
    await editVacancy({ id: vac.id, body: { status: !vac.status } }).unwrap();
  };

  if (isLoading) return <p className="p-10">Загрузка...</p>;
  if (isError) return <p className="p-10">Ошибка загрузки</p>;

  return (
    <div className='flex flex-col gap-[28px] pt-[28px] pb-[28px] pl-[100px] pr-[28px]'>
      <div className='flex items-center justify-between w-[1240px]'>
        <h1 className='text-[36px] font-bold text-[#111827]'>Вакансии</h1>
        <Link href={"/vacancies/addVacancies"}>
          <button className='w-[138px] h-[52px] bg-[#FFA900] text-white font-[600] rounded-[100px] cursor-pointer'>
            Добавить
          </button>
        </Link>
      </div>

      <div className='w-[100px] h-[4px] bg-[#FFA900]'/>
      
      <div className='flex items-center justify-center gap-[28px] flex-wrap'>
        {data.map(vac => (
          <div key={vac.id} className='w-[398px] h-[256px] rounded-[28px] p-[20px] gap-[12px] flex flex-col items-center border-[1px] border-[#E5E7EB] bg-white'>
            <div className='flex items-center justify-between w-[342px]'>
              <button className='w-[122px] h-[28px] rounded-[8px] text-white font-[600] bg-[#1F2937] text-[14px]'>
                {vac.experience}
              </button>
              <div className='flex items-center gap-[4px]'>
                <MapPin className='w-[16px] h-[16px] text-[#9CA3AF]'/>
                <h1 className='text-[#9CA3AF] text-[14px] font-[700]'>{vac.city}</h1>
              </div>
            </div>

            <div className='flex flex-col gap-[4px]'>
              <h1 className='text-[24px] font-[700] text-[#111827]'>{vac.title}</h1>
              <p className='text-[16px] font-[400] text-[#4B5563]'>{vac.desc}</p>
            </div>

            <div className='flex items-center w-[342px] justify-between'>
              <p className='text-[#FFA900] text-[16px] font-semibold cursor-pointer'>Подробнее</p>
              <div className='flex items-center gap-[12px]'>
                <Trash className='cursor-pointer text-[#9CA3AF]' onClick={() => handleDelete(vac.id)} />
                <Link href={`/vacancies/edit/${vac.id}`}>
                  <div className='flex items-center justify-center border-[1px] rounded-[28px] border-[#FFE6B6] w-[40px] h-[40px] cursor-pointer'>
                    <SquarePen className='text-[#FFA900] w-[20px] h-[20px]'/>
                  </div>
                </Link>
                <div className='flex items-center justify-center border-[1px] rounded-[28px] border-[#FFE6B6] w-[40px] h-[40px] cursor-pointer'
                     onClick={() => toggleStatus(vac)}>
                  <EyeOff className={`w-[20px] h-[20px] ${vac.status ? "text-[#FFA900]" : "text-gray-400"}`}/>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Vacancies;
