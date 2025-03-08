"use client";
import {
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
import Swal from "sweetalert2";
import DeleteIcon from "@mui/icons-material/Delete";
import isAdmin from "@/middleware/isAdmin";
import LoadingSpenieer from "@/Components/LoadingSpeiner/Loading";
import {
  useAppsBottombannerUrlDeleteMutation,
  useGetAllBottomAppsBanersQuery,
} from "@/redux/services/bannerImage/appsBottomBannerApi";

const AppsBottomBannerDelete = () => {
  const { data, isLoading } = useGetAllBottomAppsBanersQuery();
  const [deleteBanner] = useAppsBottombannerUrlDeleteMutation();

  if (isLoading) {
    return <LoadingSpenieer />;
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
      deleteBanner(id)
        .unwrap()
        .then(() => {
          if (result.isConfirmed) {
            Swal.fire("ব্যানারটি ডিলেট করা হয়েছে");
          }
        });
    });
  };
  return (
    <div className="flex my-6 flex-col max-w-6xl mx-auto ">
      <h1 className="mt-12 mb-4 md:text-3xl font-bold text-center">
        অ্যাপস বোটম ব্যানারসমূহের তালিকা
      </h1>
      <Paper sx={{ width: "100%", overflow: "hidden" }} className="mt-1">
        <TableContainer sx={{ minHeight: "20vh" }}>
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
                  ব্যানার টাইটেল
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
              {data?.map((banner) => {
                const { title, _id } = banner;
                return (
                  <TableRow key={_id} hover role="checkbox" tabIndex={-1}>
                    <TableCell colSpan={2}>{title}</TableCell>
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
    </div>
  );
};

export default isAdmin(AppsBottomBannerDelete);
