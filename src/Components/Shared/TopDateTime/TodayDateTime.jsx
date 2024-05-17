"use client";
import { TypeAnimation } from "react-type-animation";
import { Ponjika } from "ponjika";
import moment from "moment";
const DateTimeHtml = () => {
  const ponjika = new Ponjika(new Date());
  const banglaDate = `${ponjika.getDetails().bnDate} ${
    ponjika.getDetails().bnMonth
  } ${ponjika.getDetails().bnYear},রোজ ${ponjika.getDetails().bnDay}, ${
    ponjika.getDetails().season
  }কাল`;
  const englishDate = moment().format("Do MMMM YYYY, h:mm:ss a");
  return (
    <div className="text-center bg-green-800 text-white font-bold text-xl">
      <TypeAnimation
        preRenderFirstString={true}
        sequence={[
          500,
          banglaDate,
          1000,
          `এখন ইংরেজি ${englishDate}`,
          1000,
          banglaDate,
          1000,
          `এখন ইংরেজি ${englishDate}`,
          500,
        ]}
        speed={50}
        style={{ fontSize: ".6em" }}
        repeat={Infinity}
      />
    </div>
  );
};

export default DateTimeHtml;
