import UpdateDuesForm from "@/Components/Form/UpdateDuesForm";

const page = ({ params }) => {
  const duesId = params.id;
  return <UpdateDuesForm id={duesId} />;
};

export default page;
