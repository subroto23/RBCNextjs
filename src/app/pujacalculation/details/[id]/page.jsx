import LoadingSpenieer from "@/Components/LoadingSpeiner/Loading";
import Footer from "@/Components/Shared/Footer/Footer";
import Navbar from "@/Components/Shared/Navbar/Navbar";
import IndividualDataFetch from "@/Components/lib/IndividualDataFetch";
import { convertNumber } from "@/Components/utils/banglaEnglishNumberConverter";

const page = async ({ params }) => {
  const id = params.id;
  const data = await IndividualDataFetch(
    ` https://rbc-server.vercel.app/puja/parbon/single/puja/${id}`
  );
  if (!data) {
    return <LoadingSpenieer />;
  }
  const { title, selectYear, income, spend, pronami } = data;
  //Income
  const Vpronami = Number(convertNumber(income[0]?.vPronami));
  const totalGift = Number(convertNumber(income[1]?.totalGift));
  const govtGift = Number(convertNumber(income[2]?.govtGift));
  //Spend
  const protima = Number(convertNumber(spend[0]?.protima));
  const birammon = Number(convertNumber(spend[1]?.birammon));
  const spendPuja = Number(convertNumber(spend[2]?.spendPuja));
  const prosadh = Number(convertNumber(spend[3]?.prosadh));
  const decoration = Number(convertNumber(spend[4]?.decoration));
  const boxLight = Number(convertNumber(spend[5]?.boxLight));
  const ancher = Number(convertNumber(spend[6]?.ancher));
  const otherSpand = Number(convertNumber(spend[7]?.otherSpand));

  const totalIncome = Vpronami + totalGift + govtGift;
  const totlaSpend =
    protima +
    birammon +
    spendPuja +
    prosadh +
    decoration +
    boxLight +
    ancher +
    otherSpand;
  const dueOrExtra = totalIncome - totlaSpend;
  return (
    <div>
      <div className="fixed top-0 w-full">
        <Navbar />
      </div>
      <div className="max-w-7xl mx-auto min-h-screen mt-20">
        <div className="container p-4 mx-auto mb-16">
          <h1 className="md:text-4xl text-xl font-bold text-gray-700 ">
            {title} {selectYear} সালের আয় ব্যায়ের পরিমাণঃ
          </h1>
          <div>
            <h3 className="text-lg font-semibold my-4 text-green-500">
              গ্রামের প্রণামীর পরিমাণঃ
            </h3>
            <p className="text-5xl mb-6">{Vpronami}/=</p>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3 bg-white mb-6 border-2 p-6 rounded-md">
              <div className="flex flex-col items-center">
                <p className="md:text-lg font-semibold">মোট আয়ঃ</p>
                <p className="md:text-5xl font-semibold text-green-500">
                  {totalIncome}/=
                </p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-lg font-semibold">মোট ব্যায়</p>
                <p className="md:text-5xl font-semibold text-red-500">
                  {totlaSpend}/=
                </p>
              </div>
              <div className="flex flex-col items-center">
                <p className="text-lg font-semibold">
                  {dueOrExtra > 0
                    ? "অতিরিক্ত অর্থ আছে"
                    : "আয়ের চেয়ে ব্যায় বেশি"}
                </p>
                <p className="md:text-5xl font-semibold text-green-500">
                  {Math.abs(dueOrExtra)}/=
                </p>
              </div>
            </div>
          </div>
          <div className="my-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-6 p-6 ">
              <div className="flex flex-col">
                <p className="md:text-lg font-semibold text-yellow-500">
                  আয়ের বিবারণঃ-
                </p>
                <ul className="pb-6 pt-1 list-disc md:list-circle">
                  {Vpronami ? <li>গ্রামের প্রণামীঃ {Vpronami}/=</li> : null}
                  {totalGift ? <li>অনুদান অর্থঃ {totalGift}/=</li> : null}
                  {govtGift ? <li>সরকারী অর্থঃ {govtGift}/=</li> : null}
                </ul>
              </div>
              <div className="flex flex-col">
                <p className="md:text-lg font-semibold text-yellow-500">
                  ব্যায়ের বিবারণঃ-
                </p>
                <ul className="pb-6 pt-1 list-disc md:list-circle">
                  {protima ? <li>প্রতিমা বাবদঃ {protima}/=</li> : null}
                  {birammon ? <li>ব্রাম্নণ দক্ষিণাঃ {birammon}/=</li> : null}
                  {spendPuja ? <li>পূজা বাবদঃ {spendPuja}/=</li> : null}
                  {prosadh ? <li>প্রসাদ বাবদঃ {prosadh}/=</li> : null}
                  {decoration ? <li>ডেকোরেশন বাবদঃ {decoration}/=</li> : null}
                  {boxLight ? <li>বক্সলাইট বাবদঃ {boxLight}/=</li> : null}
                  {ancher ? <li>আনসার বাবদঃ {ancher}/=</li> : null}
                  {otherSpand ? <li>অন্যান্য বাবদঃ {otherSpand}/=</li> : null}
                </ul>
              </div>
            </div>
          </div>
          {pronami ? (
            <>
              <div className="my-2">
                <p className="md:text-lg font-semibold text-yellow-500 mb-5 text-center">
                  গ্রামবাসীর প্রণামীর তালিকা
                </p>
                <div className="md:columns-3 columns-2 gap-4">
                  <div dangerouslySetInnerHTML={{ __html: pronami }}></div>
                </div>
              </div>
            </>
          ) : (
            <></>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default page;
