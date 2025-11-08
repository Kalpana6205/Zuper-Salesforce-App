import React, { useEffect, useState } from "react";
import { parseOAuthHash, fetchSalesforceData } from "../services/salesforceService";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const { access_token, instance_url } = parseOAuthHash();
    if (access_token && instance_url) {
      fetchSalesforceData(access_token, instance_url, "SELECT Id, Name, Status__c, Technician__c FROM Job__c ORDER BY CreatedDate DESC LIMIT 50")
        .then(setJobs)
        .catch(console.error);
    }
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Jobs</h2>
      <div className="space-y-3">
        {jobs.map((j) => (
          <div key={j.Id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <h3 className="font-semibold">{j.Name}</h3>
                <p className="text-sm">Technician: {j.Technician__c}</p>
              </div>
              <div className="text-sm">Status: {j.Status__c}</div>
            </div>
          </div>
        ))}
        {jobs.length === 0 && <p>No jobs to show.</p>}
      </div>
    </div>
  );
}