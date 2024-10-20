import axios from "axios";
export const generateMetaImage = async (file, advatrisedText) => {
  return new Promise((resolve, reject) => {
    if (file instanceof File) {
      const reader = new FileReader();

      reader.onload = function (event) {
        const img = new Image();
        img.src = event.target.result;

        img.onload = async function () {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");

          // Set canvas size to 1200x630 (Facebook meta image size)
          const canvasWidth = 1200;
          const canvasHeight = 630;
          canvas.width = canvasWidth;
          canvas.height = canvasHeight;

          // Set max image dimensions to fit within the canvas, leaving 50px for the background
          const maxWidth = 1200;
          const maxHeight = canvasHeight - 70; // Leave 50px for background at the bottom
          let width = img.width;
          let height = img.height;

          // Maintain aspect ratio while resizing the image
          const aspectRatio = width / height;
          if (width > maxWidth || height > maxHeight) {
            if (aspectRatio > 1) {
              // Landscape orientation
              width = maxWidth;
              height = Math.round(maxWidth / aspectRatio);
            } else {
              // Portrait orientation
              height = maxHeight;
              width = Math.round(maxHeight * aspectRatio);
            }
          }

          // Draw the image at the top of the canvas
          const xOffset = (canvasWidth - width) / 2; // Center horizontally
          const yOffset = 0; // Align at the top
          ctx.drawImage(img, xOffset, yOffset, width, height);

          // Draw blue background below the image (height 50px)
          ctx.fillStyle = "#0B2063"; // Blue background
          ctx.fillRect(0, canvasHeight - 70, canvasWidth, 70); // Draw the background at the bottom

          // Add white text "Rupashi Bangla Club" on the right side of the background
          ctx.fillStyle = "#FFFFFF"; // White color
          ctx.font = "28px 'Noto Sans Bengali', sans-serif"; // 24px font size
          ctx.textAlign = "right"; // Right-align the text
          ctx.fillText(
            advatrisedText || "রূপসী বাংলা ক্লাব",
            canvasWidth - 50, // Right margin of 50px
            canvasHeight - 20 // Position 20px from the bottom
          );
          // Convert canvas to base64
          const base64Data = canvas
            .toDataURL("image/jpeg")
            .replace(/^data:image\/\w+;base64,/, "");

          // Prepare the FormData for the upload
          const form = new FormData();
          form.append("key", "f29b697f5f096645c6847c9c54f25070"); // Your ImageBB API key
          form.append("image", base64Data);

          try {
            const res = await axios.post(
              "https://api.imgbb.com/1/upload",
              form
            );
            const metaImage = res?.data?.data?.display_url;
            resolve(metaImage);
          } catch (error) {
            console.error(
              "Error uploading image:",
              error.response?.data || error.message
            );
            reject(error);
          }
        };
      };

      reader.readAsDataURL(file);
    } else {
      reject(new Error("Invalid File object"));
    }
  });
};
