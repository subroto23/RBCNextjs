const OthersUrl = () => {
  return (
    <>
      <div className="bg-black rounded-lg shadow-xl lg:col-span-2 flex">
        <div className="w-full h-full flex flex-col overflow-hidden">
          <div className="w-full py-2 border flex items-center text-center">
            <h2 className="uppercase text-center text-sm lg:text-xl font-clash tracking-widest ml-4 font-bold text-white">
              পে-স্লিপ তৈরি করুন
            </h2>
          </div>
          <div className="flex w-[100%] lg:w-[60%] border h-auto mx-auto transition ease-in duration-150">
            <iframe
              width="100%"
              height="600px"
              style={{
                overflow: "hidden",
                borderRadius: "10px",
                padding: "0 5px",
              }}
              src="https://subroto23.github.io/rbcpayslip/"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="bg-black rounded-lg shadow-xl lg:col-span-2 flex my-4">
        <div className="w-full h-full flex flex-col overflow-hidden">
          <div className="w-full py-2 border flex items-center text-center">
            <h2 className="uppercase text-center text-sm lg:text-xl font-clash tracking-widest ml-4 font-bold text-white">
              সভাপতি এবং সাধারণ সম্পাদক নোটিশ তৈরি করুন
            </h2>
          </div>
          <div className="flex w-[100%] lg:w-[60%] border h-auto mx-auto transition ease-in duration-150">
            <iframe
              width="100%"
              height="600px"
              style={{
                overflow: "hidden",
                borderRadius: "10px",
                padding: "0 5px",
              }}
              src="https://subroto23.github.io/rbcnotice/"
            ></iframe>
          </div>
        </div>
      </div>

      <div className="bg-black rounded-lg shadow-xl lg:col-span-2 flex">
        <div className="w-full h-full flex flex-col overflow-hidden">
          <div className="w-full py-2 border flex items-center text-center">
            <h2 className="uppercase text-center text-sm lg:text-xl font-clash tracking-widest ml-4 font-bold text-white">
              সুব্রত দাসের নোটিশ তৈরি করুন
            </h2>
          </div>
          <div className="flex w-[100%] lg:w-[60%] border h-auto mx-auto transition ease-in duration-150">
            <iframe
              width="100%"
              height="600px"
              style={{
                overflow: "hidden",
                borderRadius: "10px",
                padding: "0 5px",
              }}
              src="https://subroto23.github.io/Subroto-Notice/"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default OthersUrl;
