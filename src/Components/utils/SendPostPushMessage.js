import axios from "axios";

const sendPushMessage = async (payload, tokens) => {
  if (payload) {
    const sendData = {
      to: "ecbw2WqOuV2Ji0VxjDieb1:APA91bFqFe6EN1Y0zK29x2kTLvMMcBgOvs_UntMgCh1520KwV_wobhB8fMrFAd8baGSHYWwTjs8luIbghu9aVLCWdzUYduzOFVAmq_mL09oknZ-U-yCaToLnHSh-sGWuNlp33F0_ahig",
      priority: "high",
      notification: {
        title: `${payload?.title}`,
        body: `পোস্টটি করেছেন ${payload?.createdBy}`,
        icon: "https://i.ibb.co/wZH01HG/RBC-Logo.jpg",
        image: `${payload?.image}`,
        click_action: `https://rbcweb.vercel.app/post/view/${payload?._id}`,
      },
      data: {
        url: "/offers",
      },
    };

    const headers = {
      "Content-Type": "application/json",
      Authorization:
        "key=AAAA1h5d5UE:APA91bF-rzTEoOvrbEzrxArsGDkkGp1whAtekoUf1UnTxt6YKi-ASL-vOZkuUcrwhtfnuF98x-ReLVz-Q687A2ZcinGSAgocUlF6exkqnkTa044216aPO_iDxDDjX3TbQgOqPw_j3WaI",
    };

    const fcmUrl = "https://fcm.googleapis.com/fcm/send";

    await axios
      .post(fcmUrl, sendData, { headers })
      .then((res) => console.log(res));
  }
};
export default sendPushMessage;
