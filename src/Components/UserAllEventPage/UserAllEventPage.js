"use client";
import {
  Box,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import Swal from "sweetalert2";
import Link from "next/link";
import {
  useDeleteUserEventSMutation,
  useGetUserEventsQuery,
} from "@/redux/services/EventApi/EventAPiSlice";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";
const UserAllEventsPage = () => {
  const { data: UserEventsData } = useGetUserEventsQuery();
  const [deleteEvent] = useDeleteUserEventSMutation();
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
        deleteEvent(id)
          .unwrap()
          .then(() => {
            if (deletedCount > 0) {
              Swal.fire("সফলভাবে ডিলেট হয়েছে");
            }
          });
      }
    });
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div>
        <Divider>
          <h1 className="text-gredent my-4">উৎসবের তালিকা</h1>
        </Divider>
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
                  উৎসবের নাম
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
                  উৎসবের তারিখ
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
              {UserEventsData?.map((data) => {
                const { _id, title, date } = data;
                return (
                  <TableRow key={data?._id} hover role="checkbox" tabIndex={-1}>
                    <TableCell align="center">{title.slice(0, 30)}</TableCell>
                    <TableCell align="center">
                      <Link href={`/dashboard/${_id}`}>
                        {date.split("-").reverse().join("-")}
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
      {UserEventsData == undefined ? null : (
        <Box>
          <Typography className="text-red-600 font-bold my-6 text-center">
            দুঃখিত! আপনি কোনো উৎসব সংযোগ করেন নি
          </Typography>
        </Box>
      )}
    </div>
  );
};

export default isNotOnlyUser(UserAllEventsPage);
