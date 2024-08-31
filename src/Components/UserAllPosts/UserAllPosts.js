"use client";
import {
  useDeletePostsMutation,
  useGetUserPostsQuery,
} from "@/redux/services/PostsApi/PostsApiSlice";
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
import isVillagers from "@/middleware/isVillagers";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
const UsersAllPostsData = () => {
  const { data: UserPostsData } = useGetUserPostsQuery();
  const [deletePost] = useDeletePostsMutation();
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
        deletePost(id)
          .unwrap()
          .then(() => Swal.fire("সফলভাবে ডিলেট হয়েছে"));
      }
    });
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div>
        <h1 className=" text-center mt-8 md:text-3xl text-lg font-bold bg-gray-300 py-2 rounded-ss-3xl rounded-ee-3xl mb-4">
          পোস্টের তালিকা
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
                  টাইটেল
                </TableCell>
                {/* <TableCell
                  style={{
                    backgroundColor: "#191970",
                    color: "#FFF",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                  align="center"
                >
                 ছবি
                </TableCell> */}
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
              {UserPostsData?.map((data) => {
                const { _id, title } = data;
                return (
                  <TableRow key={data?._id} hover role="checkbox" tabIndex={-1}>
                    <TableCell align="center">{title.slice(0, 30)}</TableCell>
                    {/* <TableCell align="center">
                      <Image
                        src={image}
                        alt="Post Image"
                        width={100}
                        height={100}
                      />
                    </TableCell> */}
                    <TableCell align="center">
                      <Link href={`/dashboard/${_id}`}>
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
      {UserPostsData == undefined ? null : (
        <Box>
          <Typography className="text-red-600 font-bold my-6 text-center">
            দুঃখিত! আপনি কোনো পোস্ট করেন নি
          </Typography>
        </Box>
      )}
    </div>
  );
};

export default isNotOnlyUser(UsersAllPostsData);
