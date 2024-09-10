"use client";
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
import { useGetAllSpendsQuery } from "@/redux/services/spends/spendsApi";
import { useState } from "react";
import LoadingSpenieer from "../LoadingSpeiner/Loading";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import DateTimeHtml from "../Shared/TopDateTime/TodayDateTime";

const SpandViewsTableClub = () => {
  const [selectedCatagory, setSelectedCatagory] = useState("");
  let query = "";
  if (selectedCatagory.length > 0) {
    query = selectedCatagory;
  }
  const { data, isLoading } = useGetAllSpendsQuery(query);
  if (isLoading) {
    return <LoadingSpenieer />;
  }

  const withoutBank = data
    ?.filter((item) => item.type !== "bank")
    ?.reduce((acc, item) => acc + item.spendValue, 0);
  const onlyBank = data
    ?.filter((item) => item.type === "bank")
    ?.reduce((acc, item) => acc + item.spendValue, 0);

  const electricBil = data
    ?.filter((item) => item.type === "bidhut")
    ?.reduce((acc, item) => acc + item.spendValue, 0);

  const tvBill = data
    ?.filter((item) => item.type === "tv")
    ?.reduce((acc, item) => acc + item.spendValue, 0);

  const onudan = data
    ?.filter((item) => item.type === "onudan")
    ?.reduce((acc, item) => acc + item.spendValue, 0);

  const festival = data
    ?.filter((item) => item.type === "festival")
    ?.reduce((acc, item) => acc + item.spendValue, 0);

  const others = data
    ?.filter((item) => item.type === "others")
    ?.reduce((acc, item) => acc + item.spendValue, 0);
  return (
    <>
      <DateTimeHtml />
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <div className="my-6">
          <Divider className="text-gredent">
            গ্রাম এবং ক্লাবের ব্যায়ের বিবারণ
          </Divider>
          <div className="grid md:grid-cols-4 grid-cols-2 gap-6 my-3 px-2">
            <strong>ব্যায়ঃ {withoutBank}</strong>
            <strong>ব্যাংকে জমাঃ {onlyBank}</strong>
            <strong>বিদ্যুৎ বিলঃ {electricBil}</strong>
            <strong>টিভি মেরামতঃ {tvBill}</strong>
            <strong>উৎসব আয়োজনেঃ {festival}</strong>
            <strong>অনুদান {onudan}</strong>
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
                    ব্যায়কারী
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
                    ব্যায়ের বিবারণ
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
                  const { spendDate, spenderName, spendDetails, spendValue } =
                    item;
                  return (
                    <TableRow
                      key={data._id}
                      hover
                      role="checkbox"
                      tabIndex={-1}
                    >
                      <TableCell align="center">{idx + 1}</TableCell>
                      <TableCell align="center">{spendDate}</TableCell>
                      <TableCell align="center">{spenderName}</TableCell>
                      <TableCell align="center" colSpan={6}>
                        {spendDetails}
                      </TableCell>
                      <TableCell align="center">{spendValue}</TableCell>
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

export default isNotOnlyUser(SpandViewsTableClub);
