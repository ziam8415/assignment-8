export const loadDownloads = () => {
  try {
    const data = localStorage.getItem("downloads");
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.log(err);
    return [];
  }
};

// for save

export const updateDownloadList = (data) => {
  console.log(data);
  const downloadsList = loadDownloads();
  try {
    const isDuplicate = downloadsList.some((d) => d.id === data.id);
    if (isDuplicate) return alert("Already added in downloads");
    const updatedDownloadList = [...downloadsList, data];
    localStorage.setItem("downloads", JSON.stringify(updatedDownloadList));
  } catch (err) {
    console.log(err);
  }
};

// for delete

export const removeDownloadList = (id) => {
  const downloadList = loadDownloads();
  try {
    const updatedDownloadList = downloadList.filter((data) => data.id !== id);
    localStorage.setItem("downloads", JSON.stringify(updatedDownloadList));
  } catch (err) {
    console.log(err);
  }
};
