"use client";
import moment from "moment";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DataFetching from "../lib/TimeBasedDataFetching";
import { useGetAllUpcommingQuery } from "@/redux/services/upcomming/UpcommingApi";
import LoadingSpenieer from "../LoadingSpeiner/Loading";
import Navbar from "../Shared/Navbar/Navbar";
import Footer from "../Shared/Footer/Footer";
import DateTimeHtml from "../Shared/TopDateTime/TodayDateTime";

const UpcommingEvent = () => {
  // const res = await DataFetching("https://rbc-server.vercel.app/events");
  const { data: res, isLoading } = useGetAllUpcommingQuery();
  if (isLoading) {
    return <LoadingSpenieer />;
  }
  const currentDate = moment().format("YYYY-MM-DD");
  const EventsDateArrs = res?.payload?.event;
  const filtedDate = EventsDateArrs?.filter(
    (data) =>
      data?.date?.slice(0, 7) >= currentDate?.slice(0, 7) &&
      data?.date >= currentDate
  );
  const sortingEvents = filtedDate?.sort((a, b) => {
    return new Date(a.date) - new Date(b.date);
  });
  return (
    <>
      <DateTimeHtml />
      <Navbar />
      <div className="max-w-6xl mx-auto">
        <div>
          <h1 className="text-gredent py-3  rounded-full">উৎসবের তালিকা</h1>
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
                    উৎসব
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
                    বিবারণ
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
                    দিন পর
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortingEvents?.map((data) => {
                  const { _id, title, subtitle, about, date } = data;
                  const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
                  const firstDate = new Date(
                    currentDate.slice(0, 10).split(",")
                  );
                  const secondDate = new Date(date.split(","));
                  let diffDays = Math.round(
                    Math.abs((firstDate - secondDate) / oneDay)
                  );
                  if (diffDays == 0) {
                    diffDays = "আজ";
                  } else if (diffDays == 1) {
                    diffDays = "আগামীকাল";
                  }
                  const newDate = date.split("-").reverse().join("-");
                  return (
                    <TableRow key={_id} hover role="checkbox" tabIndex={-1}>
                      <TableCell align="center">{title}</TableCell>
                      <TableCell align="center">
                        {subtitle.slice(0, 30)}
                      </TableCell>
                      <TableCell align="center">{newDate}</TableCell>
                      <TableCell align="center">
                        <Typography className="bg-blue-500 text-white py-4 font-bold">
                          {typeof diffDays === "string"
                            ? diffDays
                            : diffDays - 1}
                        </Typography>
                      </TableCell>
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

export default UpcommingEvent;
