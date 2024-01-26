import CadaUpdateForm from "@/Components/Form/CadaUpdateForm";

const page = ({ params }) => {
  const id = params.cadaid;
  return (
    <div>
      <CadaUpdateForm id={id} />
    </div>
  );
};

export default page;
