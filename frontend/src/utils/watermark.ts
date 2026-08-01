/**
 * Automatic Zero Delala Watermark Utility
 * Adds a clean, semi-transparent Zero Delala brand mark to uploaded images before saving.
 */

export async function addZeroDelalaWatermark(imageSrc: string | File): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";

    const loadSource = (src: string) => {
      img.src = src;
    };

    if (imageSrc instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => loadSource(e.target?.result as string);
      reader.readAsDataURL(imageSrc);
    } else {
      loadSource(imageSrc);
    }

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(typeof imageSrc === 'string' ? imageSrc : canvas.toDataURL("image/jpeg", 0.9));
        return;
      }

      // Draw original image
      ctx.drawImage(img, 0, 0);

      // Watermark dimensions relative to image size
      const padding = Math.max(16, Math.round(canvas.width * 0.02));
      const height = Math.max(36, Math.round(canvas.height * 0.06));
      const width = Math.max(220, Math.round(canvas.width * 0.38));

      const x = canvas.width - width - padding;
      const y = canvas.height - height - padding;

      // Draw semi-transparent dark rounded badge
      const radius = Math.max(6, Math.round(height * 0.2));
      ctx.save();
      ctx.fillStyle = "rgba(12, 20, 28, 0.65)";
      
      ctx.beginPath();
      ctx.moveTo(x + radius, y);
      ctx.lineTo(x + width - radius, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
      ctx.lineTo(x + width, y + height - radius);
      ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      ctx.lineTo(x + radius, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
      ctx.lineTo(x, y + radius);
      ctx.quadraticCurveTo(x, y, x + radius, y);
      ctx.closePath();
      ctx.fill();

      // Draw Emerald Accent Pill on the left of watermark
      ctx.fillStyle = "#059669"; // Emerald 600
      ctx.beginPath();
      ctx.arc(x + radius + 10, y + height / 2, Math.max(3, height * 0.12), 0, Math.PI * 2);
      ctx.fill();

      // Watermark Text
      const fontSize = Math.max(12, Math.round(height * 0.38));
      ctx.fillStyle = "#FFFFFF";
      ctx.font = `500 ${fontSize}px Roboto, sans-serif`;
      ctx.textBaseline = "middle";
      ctx.fillText("Zero Delala • ዜሮ ደላላ", x + radius + 22, y + height / 2);

      ctx.restore();

      resolve(canvas.toDataURL("image/jpeg", 0.92));
    };

    img.onerror = () => {
      // Fallback to original string if image fails to load
      resolve(typeof imageSrc === 'string' ? imageSrc : "");
    };
  });
}
