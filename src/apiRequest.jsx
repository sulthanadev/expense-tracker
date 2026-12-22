const apiRequest = async (url, optionsObj, errMsg) => {
  const response = await fetch(url, optionsObj);

  if (!response.ok) {
    throw new Error(errMsg);
  }

  return response;
};

export default apiRequest;
