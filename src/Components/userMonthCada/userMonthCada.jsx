"use client";
import isRbc from "@/middleware/isRbc";
import { useGetuserRbcCadaQuery } from "@/redux/services/monthcada/monthcadaSlice";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import LoadingSpenieer from "../LoadingSpeiner/Loading";

const UserMonthCada = () => {
  const { data, isLoading } = useGetuserRbcCadaQuery();
  if (isLoading) {
    return <LoadingSpenieer />;
  }
  return (
    <div className="max-w-6xl mx-auto mb-16">
      <div>
        <h1 className=" text-center mt-8 md:text-3xl text-lg font-bold bg-gray-300 py-2 rounded-ss-3xl rounded-ee-3xl mb-4">
          আপনার প্রদানকৃত মাসিক চাঁদার তালিকা
        </h1>
      </div>
      <Paper
        sx={{ width: "100%", overflow: "hidden" }}
        className="mt-1 overflow-x-auto"
      >
        <TableContainer
          sx={{ minHeight: "100vh" }}
          // sx={{ maxHeight: { xs: 720, sm: 440 } }}
          className="md:h-screen"
        >
          <Table
            stickyHeader
            aria-label="sticky table"
            className="overflow-x-auto"
          >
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
                  বছর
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
                  জানুয়ারী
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
                  ফেব্রয়ারী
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
                  মার্চ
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
                  এপ্রিল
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
                  মে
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
                  জুন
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
                  জুলাই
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
                  আগস্ট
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
                  সেপ্টেম্বর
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
                  অক্টোবর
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
                  নভেম্বর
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
                  ডিসেম্বর
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data?.payment?.map((year, idx1) => {
                const years = 2014 + data?.payment?.length;
                return (
                  <TableRow key={idx1} hover role="checkbox" tabIndex={-1}>
                    <TableCell
                      align="center"
                      style={{
                        backgroundColor: "#191970",
                        color: "#FFF",
                        fontWeight: 600,
                        fontSize: "18px",
                      }}
                    >
                      {years - idx1}
                    </TableCell>
                    {year?.map((val, idx2) => (
                      <TableCell key={idx2} align="center">
                        {val}
                      </TableCell>
                    ))}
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

export default isRbc(UserMonthCada);
