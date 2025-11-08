import React from "react";
import { loginToSalesforce } from "../services/salesforceService";

export default function Login() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-3xl font-bold mb-6">Zuper-like App</h1>
      <p className="mb-4">Login with your Salesforce Developer org to continue</p>
      <button onClick={loginToSalesforce} className="bg-blue-600 text-white px-6 py-2 rounded-lg">
        Login with Salesforce
      </button>
    </div>
  );
}