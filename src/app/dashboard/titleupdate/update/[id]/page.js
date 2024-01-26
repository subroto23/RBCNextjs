import MarqueeUpdate from "@/Components/Form/MarqueeUpdate";

const page = ({ params }) => {
  const id = params.id;
  return (
    <div>
      <MarqueeUpdate id={id} />
    </div>
  );
};

export default page;
