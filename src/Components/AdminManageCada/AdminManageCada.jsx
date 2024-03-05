"use client";
import { useGetAllCadaForAdminQuery } from "@/redux/services/monthcada/monthcadaSlice";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

const AdminManageCada = () => {
  const { data, isLoading } = useGetAllCadaForAdminQuery();
  if (isLoading) {
    return;
  }
  return (
    <TableContainer sx={{ maxHeight: 800 }}>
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
                <TableCell align="center" style={{ color: "#FFF" }}>
                  {name}
                </TableCell>
                <TableCell align="center" colSpan={3} style={{ color: "#FFF" }}>
                  {prevMonthName === currMonthName
                    ? currMonthName
                    : `${prevMonthName} থেকে ${currMonthName}`}
                </TableCell>
                <TableCell align="center" style={{ color: "#FFF" }}>
                  {monthCount}
                </TableCell>
                <TableCell align="center" style={{ color: "#FFF" }}>
                  {monthCount * 50}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default AdminManageCada;
