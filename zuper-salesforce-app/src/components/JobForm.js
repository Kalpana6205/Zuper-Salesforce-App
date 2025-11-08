import React, { useState, useEffect } from "react";
import { parseOAuthHash, createSalesforceRecord, fetchSalesforceData } from "../services/salesforceService";
import { useNavigate } from "react-router-dom";

export default function JobForm() {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Pending");
  const [technician, setTechnician] = useState("");
  const [techList, setTechList] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const { access_token, instance_url } = parseOAuthHash();
    if (access_token && instance_url) {
      // load technicians for select dropdown
      fetchSalesforceData(access_token, instance_url, "SELECT Id, Name FROM Technician__c LIMIT 100")
        .then(setTechList)
        .catch(console.error);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { access_token, instance_url } = parseOAuthHash();
    if (!access_token || !instance_url) return alert("Login required.");

    const body = {
      Name: name,
      Status__c: status,
      Technician__c: technician
    };

    try {
      await createSalesforceRecord(access_token, instance_url, "Job__c", body);
      alert("Job created successfully");
      navigate("/jobs");
    } catch (err) {
      console.error(err);
      alert("Error creating job. Check console.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Create Job</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block text-sm font-medium">Job Name</label>
          <input value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full p-2 border rounded" required />
        </div>

        <div>
          <label className="block text-sm font-medium">Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)} className="mt-1 block w-full p-2 border rounded">
            <option>Pending</option>
            <option>Ongoing</option>
            <option>Completed</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Technician</label>
          <select value={technician} onChange={e => setTechnician(e.target.value)} className="mt-1 block w-full p-2 border rounded">
            <option value="">-- Select --</option>
            {techList.map(t => <option key={t.Id} value={t.Name}>{t.Name}</option>)}
          </select>
        </div>

        <div>
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Create Job</button>
        </div>
      </form>
    </div>
  );
}