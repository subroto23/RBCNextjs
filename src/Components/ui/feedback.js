import Swal from "sweetalert2";

const toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2600,
  timerProgressBar: true,
});

export const notifySuccess = (title) => toast.fire({ icon: "success", title });

export const notifyError = (error, fallback = "কাজটি সম্পন্ন হয়নি, আবার চেষ্টা করুন") =>
  Swal.fire({
    icon: "error",
    title: "সমস্যা হয়েছে",
    text: error?.data?.message || error?.message || fallback,
    confirmButtonText: "ঠিক আছে",
  });

export const confirmAction = async ({ title, text, confirmText = "হ্যাঁ, নিশ্চিত", danger = true }) => {
  const result = await Swal.fire({
    title,
    text,
    icon: danger ? "warning" : "question",
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "বাতিল",
    reverseButtons: true,
    focusCancel: danger,
  });
  return result.isConfirmed;
};
