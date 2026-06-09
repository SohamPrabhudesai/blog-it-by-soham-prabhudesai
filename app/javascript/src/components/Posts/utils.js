import dayjs from "dayjs";

export const formatDate = date => dayjs(date).format("D MMMM YYYY");

export const saveAs = ({ blob, fileName }) => {
  const objectUrl = window.URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = objectUrl;
  link.setAttribute("download", fileName);

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => {
    window.URL.revokeObjectURL(objectUrl);
  }, 150);
};
