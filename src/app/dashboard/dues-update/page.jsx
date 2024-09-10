"use client";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import Swal from "sweetalert2";
import Link from "next/link";
import isAdmin from "@/middleware/isAdmin";
import {
  useDeleteDuesMutation,
  useGetAllDuesQuery,
} from "@/redux/services/dues/duesApi";
import LoadingSpenieer from "@/Components/LoadingSpeiner/Loading";
const AllDuesValues = () => {
  const { data: useAllDues, isLoading } = useGetAllDuesQuery();
  const [deleteDues] = useDeleteDuesMutation();

  if (isLoading) {
    <LoadingSpenieer />;
  }

  const handleDelete = (id) => {
    Swal.fire({
      title: "আপনি কি নিশ্চিত?",
      text: "আপনি কিন্তু একবার ডিলেট করে ফেললে আর ফিরে পাবেন না",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "হ্যা! আমি নিশ্চিত",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteDues(id)
          .unwrap()
          .then(() => Swal.fire("সফলভাবে ডিলেট হয়েছে"));
      }
    });
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div>
        <h1 className=" text-center mt-8 md:text-3xl text-lg font-bold bg-gray-300 py-2 rounded-ss-3xl rounded-ee-3xl mb-4">
          বকেয়ার তালিকা
        </h1>
      </div>
      <Paper sx={{ width: "100%", overflow: "hidden" }} className="mt-1">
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
                  colSpan={3}
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                  বকেয়ার বিবারণ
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
                  আপডেট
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
                  ডিলেট
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {useAllDues?.payload?.map((el) => {
                return (
                  <TableRow key={el?._id} hover role="checkbox" tabIndex={-1}>
                    <TableCell align="center">{el?.name}</TableCell>
                    <TableCell align="center" colSpan={3}>
                      {el?.source?.slice(0, 30)}
                    </TableCell>
                    <TableCell align="center">
                      <Link href={`/dashboard/dues-update/${el?._id}`}>
                        <Button>
                          <BorderColorIcon className="font-bold text-black" />
                        </Button>
                      </Link>
                    </TableCell>
                    <TableCell align="center">
                      <Typography className=" py-1 font-bold">
                        <Button onClick={() => handleDelete(el?._id)}>
                          <DeleteIcon className="text-red-500" />
                        </Button>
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
  );
};

export default isAdmin(AllDuesValues);
