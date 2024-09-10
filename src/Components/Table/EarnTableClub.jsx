"use client";
import { useGetAllEarnsQuery } from "@/redux/services/earns/earnsApi";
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
import Navbar from "../Shared/Navbar/Navbar";
import Footer from "../Shared/Footer/Footer";
import { useState } from "react";
import LoadingSpenieer from "../LoadingSpeiner/Loading";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import DateTimeHtml from "../Shared/TopDateTime/TodayDateTime";

const EarnsViewsTableClub = () => {
  const [selectedCatagory, setSelectedCatagory] = useState("");
  let query = "";
  if (selectedCatagory.length > 0) {
    query = selectedCatagory;
  }
  const { data, isLoading } = useGetAllEarnsQuery(query);
  if (isLoading) {
    return <LoadingSpenieer />;
  }
  const rbcTotal = data
    ?.filter((item) => item.catagory !== "village")
    ?.reduce((acc, item) => acc + item.earnValue, 0);
  const villageTotal = data
    ?.filter((item) => item.catagory !== "rbc")
    ?.reduce((acc, item) => acc + item.earnValue, 0);

  const cada = data
    ?.filter((item) => item.type === "cada")
    ?.reduce((acc, item) => acc + item.earnValue, 0);

  const totalDhak = data
    ?.filter((item) => item.type === "dhak")
    ?.reduce((acc, item) => acc + item.earnValue, 0);
  const jomi = data
    ?.filter((item) => item.type === "jomi")
    ?.reduce((acc, item) => acc + item.earnValue, 0);

  const extraPujaMoney = data
    ?.filter((item) => item.type === "extraPujaMoney")
    ?.reduce((acc, item) => acc + item.earnValue, 0);

  const others = data
    ?.filter((item) => item.type === "others")
    ?.reduce((acc, item) => acc + item.earnValue, 0);
  return (
    <>
      <DateTimeHtml />
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <div className="my-6">
          <Divider className="text-gredent">
            গ্রাম এবং ক্লাবের আয়ের বিবারণ
          </Divider>
          <div className="grid md:grid-cols-4 grid-cols-2 gap-6 my-6 px-2">
            <strong>ক্লাবের আয়ঃ {rbcTotal}</strong>
            <strong>গ্রামের আয়ঃ {villageTotal}</strong>
            <strong>মাসিক চাঁদাঃ {cada}</strong>
            <strong>ঢাকের দক্ষিণাঃ {totalDhak}</strong>
            <strong>জমি লিজ বাবদঃ {jomi}</strong>
            <strong>পূজার অতিরিক্তঃ {extraPujaMoney}</strong>
            <strong>অন্যান্য {others}</strong>
            <select
              className="select select-primary w-full max-w-xs"
              onChange={(e) => setSelectedCatagory(e.target.value)}
            >
              <option disabled selected>
                ক্যাটাগরি নির্বাচন করুন
              </option>
              <option value="">গ্রাম এবং ক্লাব</option>
              <option value="village">গ্রাম</option>
              <option value="rbc">ক্লাব</option>
            </select>
          </div>
        </div>
        <Paper
          sx={{ width: "100%", overflow: "hidden" }}
          className="mt-1 min-h-screen mb-12"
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
                    তারিখ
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
                    জমাদানকারী
                  </TableCell>
                  <TableCell
                    style={{
                      backgroundColor: "#191970",
                      color: "#FFF",
                      fontWeight: 600,
                      fontSize: "18px",
                    }}
                    align="center"
                    colSpan={6}
                  >
                    আয়ের বিবারণ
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
                    পরিমাণ
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.map((item, idx) => {
                  const { earnDate, senderName, earnDetails, earnValue } = item;
                  return (
                    <TableRow
                      key={data._id}
                      hover
                      role="checkbox"
                      tabIndex={-1}
                    >
                      <TableCell align="center">{idx + 1}</TableCell>
                      <TableCell align="center">{earnDate}</TableCell>
                      <TableCell align="center">{senderName}</TableCell>
                      <TableCell align="center" colSpan={6}>
                        {earnDetails}
                      </TableCell>
                      <TableCell align="center">{earnValue}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </div>
      <Footer />
    </>
  );
};

export default isNotOnlyUser(EarnsViewsTableClub);
