"use client";

import {
  useGetTitleMarquiApiQuery,
  useMarqueeDeleteMutation,
} from "@/redux/services/marqueApi/marqueApiSlice";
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
import Link from "next/link";
import Swal from "sweetalert2";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import isAdmin from "@/middleware/isAdmin";

const UserMarquee = () => {
  const { data: marqueeData, isLoading: loading } = useGetTitleMarquiApiQuery();
  const [deleteMarquee] = useMarqueeDeleteMutation();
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
      deleteMarquee(id)
        .unwrap()
        .then(() => {
          if (result.isConfirmed) {
            Swal.fire("ডিলেটেট!", "ডিলেট করা হয়েছে পেজটি রিলোড দিন", "সফলভাবে");
          }
        });
    });
  };
  return (
    <div className="flex mt-2 flex-col max-w-6xl mx-auto">
      <h1 className="mt-8 mb-4 text-gradent">মারকিও এর সকল টাইটেল</h1>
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
                  colSpan={2}
                >
                  ডাটা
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
              {marqueeData?.payload?.map((data) => {
                const { title, _id } = data;
                return (
                  <TableRow key={_id} hover role="checkbox" tabIndex={-1}>
                    <TableCell colSpan={2}>{title}</TableCell>
                    <TableCell align="center">
                      <Link href={`/dashboard/titleupdate/update/${_id}`}>
                        <Button>
                          <BorderColorIcon className="font-bold text-black" />
                        </Button>
                      </Link>
                    </TableCell>
                    <TableCell align="center">
                      <Typography className=" py-1 font-bold">
                        <Button onClick={() => handleDelete(_id)}>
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
      {!marqueeData && (
        <Box>
          <Typography className="text-red-600 font-bold my-6 text-center">
            দুঃখিত! কোনো ডাটা পাওয়া যায় নি
          </Typography>
        </Box>
      )}
    </div>
  );
};

export default isAdmin(UserMarquee);
