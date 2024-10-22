"use client";
import { useGetAllDuesQuery } from "@/redux/services/dues/duesApi";
import { useGetAllCadaForAdminQuery } from "@/redux/services/monthcada/monthcadaSlice";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

const AdminManageCada = () => {
  const { data, isLoading } = useGetAllCadaForAdminQuery();
  const { data: allDues, isLoading: duesLoader } = useGetAllDuesQuery();
  if (isLoading || duesLoader) {
    return;
  }
  return (
    <>
      <Box>
        <div class="relative overflow-hidden mb-3">
          <div
            aria-hidden="true"
            class="flex absolute -top-96 start-1/2 transform -translate-x-1/2"
          >
            <div class="bg-gradient-to-r from-violet-300/50 to-purple-100 blur-3xl w-[25rem] h-[44rem] rotate-[-60deg] transform -translate-x-[10rem] dark:from-violet-900/50 dark:to-purple-900"></div>
            <div class="bg-gradient-to-tl from-blue-50 via-blue-100 to-blue-50 blur-3xl w-[90rem] h-[50rem] rounded-fulls origin-top-left -rotate-12 -translate-x-[15rem] dark:from-indigo-900/70 dark:via-indigo-900/70 dark:to-blue-900/70"></div>
          </div>

          <div class="relative z-10">
            <div class="mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-3">
              <div class="max-w-2xl text-center mx-auto">
                <div class="mt-5 max-w-2xl">
                  <h1 class="block font-semibold text-gray-800 text-2xl md:text-3xl lg:text-4xl dark:text-gray-200">
                    বিভিন্ন বকেয়া গ্রামবাসী এবং ক্লাবের
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-2 mb-3">
          {allDues?.payload?.map((el, idx) => {
            return (
              <>
                <span>
                  {/* #{idx + 1} */}
                  <b className="mx-2 text-red-700">{el?.name}</b>
                  <small className="mr-1"> {el?.source}</small>
                  <b> {el?.fixedTk - el?.paidTk}</b>
                </span>
              </>
            );
          })}
        </div>
      </Box>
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
                colSpan={3}
              >
                মাসিক চাঁদা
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
                বকেয়ার সংখ্যা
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
                মোট বকেয়া টাকা
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((dueCada) => {
              const { _id, name, monthCount, prevMonthName, currMonthName } =
                dueCada;
              return (
                <TableRow key={_id} hover role="checkbox" tabIndex={-1}>
                  <TableCell
                    align="center"
                    style={monthCount <= 0 ? { color: "#00e64d" } : null}
                  >
                    {name}
                  </TableCell>
                  <TableCell
                    align="center"
                    colSpan={3}
                    style={monthCount <= 0 ? { color: "#00e64d" } : null}
                  >
                    {prevMonthName === currMonthName
                      ? currMonthName
                      : `${prevMonthName} থেকে ${currMonthName}`}
                  </TableCell>
                  <TableCell
                    align="center"
                    style={monthCount <= 0 ? { color: "#00e64d" } : null}
                  >
                    {monthCount}
                  </TableCell>
                  <TableCell
                    align="center"
                    style={monthCount <= 0 ? { color: "#00e64d" } : null}
                  >
                    {monthCount * 50}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default AdminManageCada;
