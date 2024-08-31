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
import Swal from "sweetalert2";
import Link from "next/link";
import { useGetUserPujaCadaQuery } from "@/redux/services/pujaCada/PujaCadaSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
import isAdmin from "@/middleware/isAdmin";
import isModerator from "@/middleware/isModerator";
import isAdminOrModerator from "@/middleware/isAdminOrModerator";
const UsersAllCadaData = () => {
  const { data: cadaDatas } = useGetUserPujaCadaQuery();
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
      //   if (result.isConfirmed) {
      //     deletePost(id)
      //       .unwrap()
      //       .then(() => Swal.fire("সফলভাবে ডিলেট হয়েছে"));
      //   }
    });
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div>
        <h1 className=" text-center mt-8 md:text-3xl text-lg font-bold bg-gray-300 py-2 rounded-ss-3xl rounded-ee-3xl mb-4">
          পূজার চাঁদা তালিকা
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
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                  ধার্যকৃত অর্থ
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
                  পরিশোধ অর্থ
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
              </TableRow>
            </TableHead>
            <TableBody>
              {cadaDatas?.payload?.map((data) => {
                const { name, fixedTk, paidTk, _id } = data;
                const styles =
                  parseInt(fixedTk) === parseInt(paidTk)
                    ? `text-green-400 font-bold text-white"`
                    : `text-red-500 font-bold`;
                return (
                  <TableRow key={data._id} hover role="checkbox" tabIndex={-1}>
                    <TableCell className={styles} align="center">
                      {name}
                    </TableCell>
                    <TableCell align="center">{fixedTk}</TableCell>
                    <TableCell className={styles} align="center">
                      {paidTk}
                    </TableCell>
                    <TableCell align="center">
                      <Link href={`/dashboard/useralllcada/${_id}`}>
                        <Button>
                          <BorderColorIcon className="font-bold text-black" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      {!cadaDatas && (
        <Box>
          <Typography className="text-red-600 font-bold my-6 text-center">
            দুঃখিত! কোনো ডাটা পাওয়া যায় নি
          </Typography>
        </Box>
      )}
    </div>
  );
};

export default isAdminOrModerator(UsersAllCadaData);
