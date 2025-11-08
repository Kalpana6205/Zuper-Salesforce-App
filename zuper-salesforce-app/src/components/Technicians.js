import React, { useEffect, useState } from "react";
import { parseOAuthHash, fetchSalesforceData } from "../services/salesforceService";

export default function Technicians() {
  const [techs, setTechs] = useState([]);

  useEffect(() => {
    const { access_token, instance_url } = parseOAuthHash();
    if (access_token && instance_url) {
      // Assumes a custom object Technician__c with fields Name and Phone__c
      fetchSalesforceData(access_token, instance_url, "SELECT Id, Name, Phone__c FROM Technician__c LIMIT 50")
        .then(setTechs)
        .catch(console.error);
    }
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Technicians</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {techs.map(t => (
          <div key={t.Id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{t.Name}</h3>
            <p>Phone: {t.Phone__c || "—"}</p>
          </div>
        ))}
        {techs.length === 0 && <p>No technicians found. Create Technician__c records in Salesforce.</p>}
      </div>
    </div>
  );
}