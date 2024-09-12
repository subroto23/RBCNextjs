"use client";
import { useGetTitleMarquiApiQuery } from "@/redux/services/marqueApi/marqueApiSlice";
import { useGetUserPujaCadaQuery } from "@/redux/services/pujaCada/PujaCadaSlice";
import {
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import DataFetching from "../lib/TimeBasedDataFetching";
import LoadingSpenieer from "../LoadingSpeiner/Loading";

export async function generateMetadata({ params }) {
  const title = await DataFetching(
    "https://rbc-server.vercel.app/title/heading"
  );
  const titleData = title?.payload[0];
  return {
    title: `${titleData?.payload[0]?.title} || রূপসী বাংলা ক্লাব`,
    description: `${titleData?.payload[0]?.title} || রূপসী বাংলা ক্লাব`,
    openGraph: {
      title: `${titleData?.payload[0]?.title} || রূপসী বাংলা ক্লাব`,
      description: `${titleData?.payload[0]?.title} || রূপসী বাংলা ক্লাব`,
      url: "https://rbcweb.vercel.app/",
      siteName: "রূপসী বাংলা ক্লাব",
      images: [
        {
          url: "https://i.ibb.co/xJ6tNPm/370199621-1506006976849669-7172134973052735196-n.jpg",
          width: 800,
          height: 600,
        },
        {
          url: "https://i.ibb.co/xJ6tNPm/370199621-1506006976849669-7172134973052735196-n.jpg",
          width: 1800,
          height: 1600,
          alt: "random image",
        },
      ],
      locale: "en_bd",
      type: "website",
    },
  };
}
const PujaCada = () => {
  const { data: pujaCadas, isLoading } = useGetUserPujaCadaQuery();
  const { data: titleCada } = useGetTitleMarquiApiQuery();
  if (isLoading) {
    return (
      <>
        <div className="flex justify-center items-center h-[100vh]">
          <div
            aria-label="Loading..."
            role="status"
            className="flex items-center space-x-2"
          >
            <svg
              className="h-20 w-20 animate-spin stroke-gray-500"
              viewBox="0 0 256 256"
            >
              <line
                x1="128"
                y1="32"
                x2="128"
                y2="64"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="195.9"
                y1="60.1"
                x2="173.3"
                y2="82.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="224"
                y1="128"
                x2="192"
                y2="128"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="195.9"
                y1="195.9"
                x2="173.3"
                y2="173.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="128"
                y1="224"
                x2="128"
                y2="192"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="60.1"
                y1="195.9"
                x2="82.7"
                y2="173.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="32"
                y1="128"
                x2="64"
                y2="128"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
              <line
                x1="60.1"
                y1="60.1"
                x2="82.7"
                y2="82.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="24"
              ></line>
            </svg>
            <span className="text-xl font-medium text-gray-500">
              অপেক্ষা করুন...
            </span>
          </div>
        </div>
      </>
    );
  }
  return (
    <div classNameName="max-w-6xl mx-auto">
      <div classNameName="my-6">
        <Divider classNameName="text-gredent">
          {titleCada?.payload[0]?.title}
        </Divider>
      </div>
      <Paper
        sx={{ width: "100%", overflow: "hidden" }}
        classNameName="mt-1 min-h-screen"
      >
        <TableContainer sx={{ minHeight: "100vh" }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                  #
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                  নাম
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                  ধার্যকৃত
                </TableCell>
                <TableCell
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                  পরিশোধ
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pujaCadas?.payload?.map((data, idx) => {
                const { name, fixedTk, paidTk } = data;
                const redAnfGreen =
                  parseInt(fixedTk) === parseInt(paidTk)
                    ? `text-green-400 font-bold`
                    : `text-red-500 font-bold`;
                return (
                  <TableRow key={data._id} hover role="checkbox" tabIndex={-1}>
                    <TableCell
                      sx={
                        Number(fixedTk) === Number(paidTk)
                          ? { fontWeight: "bold", color: "#4ade80" }
                          : { fontWeight: "bold", color: "#ef4444" }
                      }
                      align="center"
                    >
                      {idx + 1}
                    </TableCell>
                    <TableCell
                      sx={
                        Number(fixedTk) === Number(paidTk)
                          ? { fontWeight: "bold", color: "#4ade80" }
                          : { fontWeight: "bold", color: "#ef4444" }
                      }
                      align="center"
                    >
                      {name}
                    </TableCell>
                    <TableCell
                      sx={
                        Number(fixedTk) === Number(paidTk)
                          ? { fontWeight: "bold", color: "#4ade80" }
                          : { fontWeight: "bold", color: "#ef4444" }
                      }
                      align="center"
                    >
                      {fixedTk}
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={
                        Number(fixedTk) === Number(paidTk)
                          ? { fontWeight: "bold", color: "#4ade80" }
                          : { fontWeight: "bold", color: "#ef4444" }
                      }
                    >
                      {" "}
                      {paidTk}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </div>
  );
};

export default PujaCada;
