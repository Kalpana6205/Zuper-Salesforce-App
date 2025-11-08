import React, { useEffect, useState } from "react";
import { parseOAuthHash, fetchSalesforceData } from "../services/salesforceService";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [token, setToken] = useState(null);
  const [instance, setInstance] = useState(null);

  useEffect(() => {
    const { access_token, instance_url } = parseOAuthHash();
    if (access_token && instance_url) {
      setToken(access_token);
      setInstance(instance_url);
      loadJobs(access_token, instance_url);
    }
  }, []);

  const loadJobs = async (t, inst) => {
    try {
      const data = await fetchSalesforceData(t, inst, "SELECT Id, Name, Status__c, Technician__c FROM Job__c LIMIT 12");
      setJobs(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <header className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <nav className="space-x-4">
          <Link to="/jobs" className="text-blue-600">Jobs</Link>
          <Link to="/technicians" className="text-blue-600">Technicians</Link>
          <Link to="/create-job" className="text-blue-600">Create Job</Link>
        </nav>
      </header>

      <section>
        <h3 className="text-xl font-semibold mb-4">Recent Jobs</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {jobs.map((job) => (
            <div key={job.Id} className="bg-white p-4 rounded shadow">
              <h4 className="font-semibold">{job.Name}</h4>
              <p>Status: {job.Status__c}</p>
              <p>Technician: {job.Technician__c}</p>
            </div>
          ))}
          {jobs.length === 0 && <p>No jobs found. Create some in Salesforce or use Create Job.</p>}
        </div>
      </section>
    </div>
  );
}