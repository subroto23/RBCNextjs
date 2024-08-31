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
import isNotOnlyUser from "@/middleware/isNotOnlyUser";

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
  const { data: pujaCadas } = useGetUserPujaCadaQuery();
  const { data: titleCada } = useGetTitleMarquiApiQuery();
  return (
    <div className="max-w-6xl mx-auto">
      <div className="my-6">
        <Divider className="text-gredent">
          {titleCada?.payload[0]?.title}
        </Divider>
      </div>
      <Paper
        sx={{ width: "100%", overflow: "hidden" }}
        className="mt-1 min-h-screen"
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
                    <TableCell align="center">{idx + 1}</TableCell>
                    <TableCell className={`${redAnfGreen}`} align="center">
                      {name}
                    </TableCell>
                    <TableCell align="center">{fixedTk}</TableCell>
                    <TableCell className={`${redAnfGreen}`} align="center">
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

export default isNotOnlyUser(PujaCada);
