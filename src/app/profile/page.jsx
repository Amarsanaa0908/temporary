// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter, useSearchParams } from 'next/navigation';
// import { TbAlertTriangleFilled } from 'react-icons/tb';
// import { Photo } from '@/ui';

// const getDeviceType = () => {
//   const ua = navigator.userAgent;

//   if (/android/i.test(ua)) {
//     return 'android';
//   } else if (/iPad|iPhone|iPod/.test(ua)) {
//     return 'ios';
//   } else {
//     return 'computer';
//   }
// };

// const Profile = () => {
//   const router = useRouter();

//   const searchParams = useSearchParams();
//   const userID = searchParams.get('id');

//   const [hasID, setHasID] = useState(false);

//   useEffect(() => {
//     if (userID) {
//       setHasID(true);

//       const deviceType = getDeviceType();

//       switch (deviceType) {
//         case 'ios':
//         case 'android':
//           router.replace(`timex://profile/id=${userID}`);
//           break;

//         default:
//           router.replace('/');
//       }
//     } else {
//       setHasID(false);
//     }
//   }, [userID, router]);

//   return (
//     <main className='h-screen grid place-content-center bg-white'>
//       {hasID ? (
//         <Photo
//           className='w-40'
//           image='/images/logo_loader.gif'
//           noIMG_URL
//         />
//       ) : (
//         <div className='flex gap-3 border-orange-500 bg-white border rounded-xl px-4 py-3'>
//           <TbAlertTriangleFilled
//             color='orange'
//             size={24}
//           />

//           <div className='flex flex-col gap-1'>
//             <b>Ямар нэгэн алдаа гарлаа</b>
//             <p>Та дахин оролдоно уу</p>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// };

// export default Profile;

'use client';

import React, { useState, useEffect } from 'react';
import moment from 'moment';

function generateWeeks(startDateStr, totalDays) {
  const weeks = {}; // 7 хоногуудыг хадгалах объект
  const intervals = {}; // 7 хоногийн интервалын огноог хадгалах объект
  const startDate = moment(startDateStr); // Эхний огноог moment объект болгох
  let weekIndex = 1; // 7 хоногийн индексийн тоолуур (1-р 7 хоног, 2-р 7 хоног гэх мэт)

  for (let day = 0; day < totalDays; day += 7) {
    // totalDays хүртэл алхаж, 7 хоногийн дараалал бүрдүүлнэ
    const weekDays = []; // 7 хоногийн өдөр (дугаар) хадгалах массив

    for (let i = 0; i < 7 && day + i < totalDays; i++) {
      // 7 хоногт байх өдөр бүрийг нэмэх, "day + i" нь тухайн 7 хоногийн өдөр
      weekDays.push(day + i + 1); // Хоногийн дугаар, 1-ээс эхэлнэ
    }

    const weekStart = startDate.clone().add(day, 'days'); // 7 хоногийн эхлэх өдөр
    const weekEnd = weekStart.clone().add(weekDays.length - 1, 'days'); // 7 хоногийн төгсгөл өдөр

    // 7 хоногийн өдрүүд болон интервалын огноог хадгална
    weeks[weekIndex] = weekDays;
    intervals[weekIndex] = `${weekStart.format(
      'YYYY.MM/DD'
    )} ~ ${weekEnd.format('MM/DD')}`; // Огнооны интервал

    weekIndex++; // 7 хоногийн индексийг нэмэх
  }

  return { weeks, intervals }; // 7 хоногийн өдрүүд болон интервалуудыг буцаана
}

export default function WeekSelector() {
  const today = moment(); // Өнөөдрийн огноо
  const startDate = today.clone().startOf('month').format('YYYY-MM-DD'); // Сар эхлэх өдөр
  const totalDays = today.daysInMonth(); // Сар дахь нийт хоног

  const { weeks, intervals } = generateWeeks(startDate, totalDays);

  // Өнөөдрийн 7 хоногийг тодорхойлох
  const currentDayOfMonth = moment().date();
  let currentWeek = 1;

  Object.keys(weeks).forEach((week) => {
    if (weeks[week].includes(currentDayOfMonth)) {
      currentWeek = week;
    }
  });

  const [selectedWeek, setSelectedWeek] = useState(currentWeek); // Өнөөдрийн 7 хоногийг автоматаар сонгох

  return (
    <div className='p-4'>
      <label className='block mb-2 font-semibold'>7 хоног сонгох:</label>
      <select
        value={selectedWeek}
        onChange={(e) => setSelectedWeek(e.target.value)}
        className='border border-gray-300 p-2 rounded'
      >
        {Object.keys(weeks).map((week) => (
          <option
            key={week}
            value={week}
          >
            {intervals[week]} {/* Өөрчилсөн интервал харуулах */}
          </option>
        ))}
      </select>

      <div className='mt-4'>
        <p className='text-gray-700 text-sm mb-1'>
          🗓 {intervals[selectedWeek]}
        </p>
        <div className='flex gap-2 flex-wrap'>
          {weeks[selectedWeek].map((day) => (
            <span
              key={day}
              className='bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full'
            >
              {day}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
