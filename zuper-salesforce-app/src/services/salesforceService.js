import axios from "axios";

// Start OAuth login
export const loginToSalesforce = () => {
  const loginUrl = `${process.env.REACT_APP_LOGIN_URL}/services/oauth2/authorize?response_type=token&client_id=${process.env.REACT_APP_CLIENT_ID}&redirect_uri=${process.env.REACT_APP_REDIRECT_URI}`;
  window.location.href = loginUrl;
};

// Extract access token and instance url from URL hash after OAuth implicit flow
export const parseOAuthHash = () => {
  const hash = window.location.hash.substring(1); // remove '#'
  const params = new URLSearchParams(hash);
  return {
    access_token: params.get("access_token"),
    instance_url: params.get("instance_url"),
  };
};

export const fetchSalesforceData = async (token, instanceUrl, query) => {
  const response = await axios.get(
    `${instanceUrl}/services/data/${process.env.REACT_APP_API_VERSION}/query?q=${encodeURIComponent(query)}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.records;
};

export const createSalesforceRecord = async (token, instanceUrl, objectApiName, body) => {
  const response = await axios.post(
    `${instanceUrl}/services/data/${process.env.REACT_APP_API_VERSION}/sobjects/${objectApiName}/`,
    body,
    { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } }
  );
  return response.data;
};