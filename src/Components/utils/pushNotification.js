import axios from "axios";

export const PushNotification = async (fcmToken, title, body, image) => {
  const headers = {
    "Content-Type": "application/json",
    Authorization:
      "key=AAAA1h5d5UE:APA91bF-rzTEoOvrbEzrxArsGDkkGp1whAtekoUf1UnTxt6YKi-ASL-vOZkuUcrwhtfnuF98x-ReLVz-Q687A2ZcinGSAgocUlF6exkqnkTa044216aPO_iDxDDjX3TbQgOqPw_j3WaI",
  };

  const fcmUrl = "https://fcm.googleapis.com/fcm/send";

  const notificationData = {
    priority: "high",
    notification: {
      title: title,
      body: body,
      icon: "https://i.ibb.co/wZH01HG/RBC-Logo.jpg",
      image: image || "https://i.ibb.co/wZH01HG/RBC-Logo.jpg",
      click_action: `https://rbcweb.vercel.app`,
    },
    data: {
      url: "/offers",
    },
  };

  fcmToken?.tokens?.map(async (element) => {
    const sendData = { ...notificationData, to: element };
    try {
      await axios.post(fcmUrl, sendData, { headers }).then((res) => {
        console.log(res.data, element);
        return element;
      });
    } catch (error) {
      console.log(error);
    }
  });
};
