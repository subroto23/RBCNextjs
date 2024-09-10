"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import isNotOnlyUser from "@/middleware/isNotOnlyUser";

const PujaCalculationView = ({ item }) => {
  const router = useRouter();
  let imageUrl;
  switch (item.catagory) {
    case "kali":
      imageUrl =
        "https://i.pinimg.com/originals/ee/e7/e7/eee7e79f3752f5bccf43b59d6a2fda55.jpg";
      break;
    case "sorosothi":
      imageUrl =
        "https://i.pinimg.com/736x/79/8b/97/798b978cfaf4e7dcc8f6ccc8594fe44d.jpg";
      break;
    case "chotoro":
      imageUrl =
        "https://i1.wp.com/godofindia.com/wp-content/uploads/2017/05/lord-shiva-8.jpg";
      break;
    case "basto":
      imageUrl =
        "https://avatars.mds.yandex.net/i?id=690c77b6fd376a673c73e8d3eacb6b700c111353-12484384-images-thumbs&n=13";
      break;
    case "durga":
      imageUrl =
        "https://lh3.googleusercontent.com/-5WqZHDmAyfmEiqzSXz2s7EBD_puV5Z06EIjpkqAAsG31a2PX11RTtoTyUI3cUb7euko=w300";
      break;

    default:
      break;
  }

  const handleClicked = (id) => {
    router.push(`pujacalculation/details/${id}`);
  };
  return (
    <>
      <div className="card bg-base-400 shadow-xl image-full h-44 mb-6 mt-4">
        <figure>
          <Image
            src={imageUrl}
            alt={item.title}
            width={200}
            height={100}
            className="w-full object-cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {item?.title} {item?.selectYear} সালের হিসাব
          </h2>
          <p></p>
          <div className="card-actions justify-end">
            <button
              onClick={() => handleClicked(item?._id)}
              className="btn btn-primary"
            >
              বিস্তারিত দেখুন
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default isNotOnlyUser(PujaCalculationView);
