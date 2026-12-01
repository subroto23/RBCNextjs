import { uploadImage } from "@/lib/api";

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

          // Set max image dimensions to fit within the canvas, leaving space for background
          const maxWidth = 1200;
          const maxHeight = canvasHeight - 80; // Leave 80px for background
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

          // Draw the image at the top of the canvas without a border
          const xOffset = (canvasWidth - width) / 2; // Center horizontally
          const yOffset = 0; // Start drawing at the top
          ctx.drawImage(img, xOffset, yOffset, width, height);

          // // Draw a 10px green background above the yellow section
          // ctx.fillStyle = "#00FF00"; // Green color
          // ctx.fillRect(0, canvasHeight - 90, canvasWidth, 10); // Draw green rectangle

          // Draw a 20% width parallelogram background on the left
          const blueWidth = canvasWidth * 0.2; // 20% of canvas width
          ctx.fillStyle = "#FFFFFF"; // White background color

          ctx.beginPath();
          ctx.moveTo(0, canvasHeight - 80); // Bottom left corner
          ctx.lineTo(blueWidth, canvasHeight - 80); // Bottom right corner of the left rectangle
          ctx.lineTo(blueWidth, canvasHeight); // Top right corner skewed
          ctx.lineTo(0, canvasHeight); // Top left corner skewed
          ctx.closePath();
          ctx.fill();

          // Draw the remaining 80% rectangle for the yellow background
          ctx.fillStyle = "#FFFF33"; // Yellow color
          ctx.fillRect(
            blueWidth,
            canvasHeight - 80,
            canvasWidth - blueWidth,
            80
          );

          // Calculate vertical center for blue section text
          const blueCenterY = canvasHeight - 80 + 45; // Center vertically within the 80px height

          // Add white text in the middle of the blue section
          ctx.fillStyle = "#004D99"; // Text color
          ctx.font = "28px 'Noto Sans Bengali', sans-serif"; // Bold font size
          ctx.textAlign = "center"; // Center the text horizontally
          ctx.fillText(
            "রূপসী বাংলা ক্লাব", // Static text in Bengali
            blueWidth / 2, // Center horizontally in the blue section
            blueCenterY // Center vertically in the blue section
          );

          // Add smaller text below "রূপসী বাংলা ক্লাব" with a 2px gap
          ctx.fillStyle = "#003366"; // Text color for the smaller text
          ctx.font = "13px 'Noto Sans Bengali', sans-serif"; // Smaller font size
          const smallText = "সামাজিক উন্নয়নমূলক সংগঠন"; // Smaller text
          ctx.fillText(
            smallText, // Text to draw
            blueWidth / 2, // Center horizontally in the blue section
            blueCenterY + 18 // Add 18px gap below the main text
          );

          // Calculate vertical center for yellow section text
          const yellowCenterY = canvasHeight - 80 + 45; // Vertically centered in the yellow section

          // Add black text on the yellow section (advertised text) with stroke
          ctx.fillStyle = "#000000"; // Black color for fill
          ctx.strokeStyle = "#FFFFFF"; // White color for stroke

          ctx.font = "bold 28px 'Noto Sans Bengali', sans-serif"; // Bold font size
          ctx.textAlign = "right"; // Right-align the text

          // Then fill the text
          ctx.fillText(
            advatrisedText || "চলবো মোরা একসাথে, জয় করবো মানবতাকে",
            canvasWidth - 50, // Right margin of 50px
            yellowCenterY // Vertically centered in the yellow section
          );

          // Convert canvas to base64
          const base64Data = canvas
            .toDataURL("image/jpeg")
            .replace(/^data:image\/\w+;base64,/, "");

          // Prepare the FormData for the upload
          try {
            const { displayUrl: metaImage } = await uploadImage(`data:image/jpeg;base64,${base64Data}`);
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
