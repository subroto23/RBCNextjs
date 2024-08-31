"use client";
import {
  Box,
  Button,
  ButtonGroup,
  FormControl,
  InputLabel,
  NativeSelect,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import Swal from "sweetalert2";
import {
  useDeleteAuthUserMutation,
  useGetAllUsersQuery,
  useUpdateRoleUserMutation,
} from "@/redux/services/authUser/authUserSlice";
import DeleteIcon from "@mui/icons-material/Delete";
import isAdmin from "@/middleware/isAdmin";
const ManageUser = () => {
  const { data: users } = useGetAllUsersQuery();
  const [updateUser] = useUpdateRoleUserMutation();
  const [deleteUsers] = useDeleteAuthUserMutation();
  const handleRoleChange = (id, value) => {
    Swal.fire({
      title: "আপনি কি নিশ্চিত?",
      text: "আপনি জানেন তো ? ব্যবহারকারীর রোল চেঞ্জ হচ্ছে",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "হ্যা! আমি নিশ্চিত",
    }).then(() => {
      updateUser({ id, role: value })
        .unwrap()
        .then(() => {
          Swal.fire("সফল্ভাবে রোল চেঞ্জ হয়েছে");
        });
    });
  };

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
      console.log(id);
      if (result.isConfirmed) {
        deleteUsers(id)
          .unwrap()
          .then(() => Swal.fire("সফলভাবে ডিলেট হয়েছে"));
      }
    });
  };
  return (
    <div className="max-w-6xl mx-auto">
      <div>
        <h1 className="text-gredent mb-4">ব্যাবহার কারীর তালিকা</h1>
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
                  colSpan={2}
                >
                  ইমেইল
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
                  রোল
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
              {users?.map((data) => {
                const { _id, name, email, role } = data;
                return (
                  <TableRow key={data._id} hover role="checkbox" tabIndex={-1}>
                    <TableCell align="center">{name}</TableCell>
                    <TableCell align="center" colSpan={2}>
                      {email}
                    </TableCell>
                    <TableCell align="center" colSpan={3}>
                      <ButtonGroup size="small" aria-label="small button group">
                        <Button
                          onDoubleClick={() => handleRoleChange(_id, "user")}
                          disabled={role === "user"}
                        >
                          user
                        </Button>
                        ,
                        <Button
                          onDoubleClick={() =>
                            handleRoleChange(_id, "villagers")
                          }
                          disabled={role === "villagers"}
                        >
                          villagers
                        </Button>
                        ,
                        <Button
                          onDoubleClick={() => handleRoleChange(_id, "rbc")}
                          disabled={role === "rbc"}
                        >
                          rbc
                        </Button>
                        ,
                        <Button
                          onDoubleClick={() =>
                            handleRoleChange(_id, "moderator")
                          }
                          disabled={role === "moderator"}
                        >
                          moderator
                        </Button>
                        ,
                        <Button
                          onDoubleClick={() => handleRoleChange(_id, "admin")}
                          disabled={role === "admin"}
                        >
                          admin
                        </Button>
                        ,
                      </ButtonGroup>
                    </TableCell>
                    <TableCell align="center">
                      <Button onDoubleClick={() => handleDelete(_id)}>
                        <DeleteIcon className="font-bold text-black" />
                      </Button>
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

export default isAdmin(ManageUser);
