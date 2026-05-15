import React from "react";
import DownloadIcon from "@mui/icons-material/Download";

const DownloadApp = () => {
  return (
    <div className="overflow-hidden bg-gray-200 py-2">
      <div className="mx-auto max-w-7xl flex justify-evenly items-center gap-x-4">
        <p className="text-xs text-gray-900">
          <strong className="font-semibold">আমাদের মোবাইল অ্যাপ</strong>
        </p>
        <div>
          <a
            // href="https://www.upload-apk.com/dNgT1fXyrXvRWSX"
            // href="https://storage2.fastupload.io/d437a02faa22889d/kadirdi_daspara_mobile_apps.apk?download_token=cfbd3cb21b7e810cad2a74440f1535591f0bd269a5ff0af8a5ef813d130a7811"
            // href="https://www.upload-apk.com/vy7qRRujY69eJfE"
            // href="https://www.upload-apk.com/H1FgbFJeQvuSWY7"
            href=" https://apars.b-cdn.net/dp/00abcefghijklmnopqrstuvwx/rbc-app-v8a.apk"
            className="rounded-full bg-gray-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            <DownloadIcon sx={{ fontSize: 20 }} />
            ডাউনলোড করুন
          </a>
        </div>
      </div>
    </div>
  );
};

export default DownloadApp;
