// import Footer from "@/Components/Shared/Footer/Footer";
// import Navbar from "@/Components/Shared/Navbar/Navbar";
// import DateTimeHtml from "@/Components/Shared/TopDateTime/TodayDateTime";
// import DataFetching from "@/Components/lib/TimeBasedDataFetching";
// import Image from "next/image";

// const page = async () => {
//   const res = await DataFetching("https://rbc-server.vercel.app/puja/parbon");

//   return (
//     <div>
//       <DateTimeHtml />
//       <Navbar />
//       <div>
//         {res?.map((item) => {
//           return (
//             <div
//               key={item._id}
//               class="max-w-sm rounded overflow-hidden shadow-lg"
//             >
//               {console.log(item)}
//               <Image
//                 class="w-full"
//                 src={imageData}
//                 alt="Sunset in the mountains"
//                 width={100}
//                 height={100}
//               />
//               <div class="px-6 py-4">
//                 <div class="font-bold text-xl mb-2">The Coldest Sunset</div>
//                 <p class="text-gray-700 text-base">
//                   Lorem ipsum dolor sit amet, consectetur adipisicing elit.
//                   Voluptatibus quia, nulla! Maiores et perferendis eaque,
//                   exercitationem praesentium nihil.
//                 </p>
//               </div>
//               <div class="px-6 pt-4 pb-2">
//                 <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
//                   #photography
//                 </span>
//                 <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
//                   #travel
//                 </span>
//                 <span class="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
//                   #winter
//                 </span>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//       <Footer />
//     </div>
//   );
// };

// export default page;

const page = () => {
  return <div></div>;
};

export default page;
