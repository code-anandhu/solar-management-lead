import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/Navbar";

import StatCard from "../components/StatCard";

import API from "../services/api";

function Dashboard() {

  const [leads,
    setLeads] =
    useState<any[]>([]);

  useEffect(() => {

    fetchLeads();

  }, []);

  const fetchLeads = async () => {

    try {

      const res =
        await API.get("/leads");

      setLeads(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  // TOTAL LEADS

  const totalLeads =
    leads.length;

  // PIPELINE COUNTS

  const newLeads =
    leads.filter(
      (lead) =>
        lead.status ===
        "New Lead"
    ).length;

  const contactedLeads =
    leads.filter(
      (lead) =>
        lead.status ===
        "Contacted"
    ).length;

  const siteVisitLeads =
    leads.filter(
      (lead) =>
        lead.status ===
        "Site Visit Scheduled"
    ).length;

  const proposalLeads =
    leads.filter(
      (lead) =>
        lead.status ===
        "Proposal Sent"
    ).length;

  const wonLeads =
    leads.filter(
      (lead) =>
        lead.status ===
        "Won"
    ).length;

  const lostLeads =
    leads.filter(
      (lead) =>
        lead.status ===
        "Lost"
    ).length;

  // CONVERSION RATE

  const conversionRate =
    totalLeads > 0
      ? (
          (wonLeads /
            totalLeads) *
          100
        ).toFixed(1)
      : 0;

  return (

    <div className="bg-light min-vh-100">

      <Navbar />

      <div className="container py-4">

        {/* HEADER */}

        <div className="mb-4">

          <h2 className="fw-bold">

            Dashboard

          </h2>

          <p className="text-muted">

            Solar CRM Overview

          </p>

        </div>

        {/* MAIN STAT CARDS */}

        <div className="row g-4 mb-4">

          <div className="col-md-3">

            <StatCard
              title="Total Leads"
              value={totalLeads}
              gradient="linear-gradient(135deg,#36d1dc,#5b86e5)"
            />

          </div>

          <div className="col-md-3">

            <StatCard
              title="Won Leads"
              value={wonLeads}
              gradient="linear-gradient(135deg,#11998e,#38ef7d)"
            />

          </div>

          <div className="col-md-3">

            <StatCard
              title="Lost Leads"
              value={lostLeads}
              gradient="linear-gradient(135deg,#fc4a1a,#f7b733)"
            />

          </div>

          <div className="col-md-3">

            <StatCard
              title="Conversion Rate"
              value={`${conversionRate}%`}
              gradient="linear-gradient(135deg,#8e2de2,#4a00e0)"
            />

          </div>

        </div>

        {/* PIPELINE BREAKDOWN */}

        <div className="card border-0 shadow-sm mb-4">

          <div className="card-body">

            <h5 className="fw-bold mb-4">

              Lead Pipeline Breakdown

            </h5>

            <div className="row g-3">

              <div className="col-md-2">

                <div
                  className="text-white rounded p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg,#2193b0,#6dd5ed)",
                  }}
                >

                  <h6>New</h6>

                  <h3>{newLeads}</h3>

                </div>

              </div>

              <div className="col-md-2">

                <div
                  className="text-white rounded p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg,#396afc,#2948ff)",
                  }}
                >

                  <h6>Contacted</h6>

                  <h3>{contactedLeads}</h3>

                </div>

              </div>

              <div className="col-md-2">

                <div
                  className="text-dark rounded p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg,#f7971e,#ffd200)",
                  }}
                >

                  <h6>Site Visit</h6>

                  <h3>{siteVisitLeads}</h3>

                </div>

              </div>

              <div className="col-md-2">

                <div
                  className="text-white rounded p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg,#834d9b,#d04ed6)",
                  }}
                >

                  <h6>Proposal</h6>

                  <h3>{proposalLeads}</h3>

                </div>

              </div>

              <div className="col-md-2">

                <div
                  className="text-white rounded p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg,#11998e,#38ef7d)",
                  }}
                >

                  <h6>Won</h6>

                  <h3>{wonLeads}</h3>

                </div>

              </div>

              <div className="col-md-2">

                <div
                  className="text-white rounded p-3 text-center"
                  style={{
                    background:
                      "linear-gradient(135deg,#eb3349,#f45c43)",
                  }}
                >

                  <h6>Lost</h6>

                  <h3>{lostLeads}</h3>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* RECENT LEADS */}

        <div className="card border-0 shadow-sm">

          <div className="card-body">

            <div className="d-flex justify-content-between align-items-center mb-4">

              <h5 className="fw-bold mb-0">

                5 Most Recent Leads

              </h5>

            </div>

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-light">

                  <tr>

                    <th>Name</th>

                    <th>Phone</th>

                    <th>Location</th>

                    <th>Status</th>

                    <th>Date</th>

                  </tr>

                </thead>

                <tbody>

                  {leads.length > 0 ? (

                    leads
                      .slice(0, 5)
                      .map((lead) => (

                        <tr key={lead._id}>

                          <td className="fw-semibold">

                            {lead.full_name}

                          </td>

                          <td>

                            {lead.phone}

                          </td>

                          <td>

                            {lead.location}

                          </td>

                          <td>

                            <span
                              className={`badge ${
                                lead.status === "Won"
                                  ? "bg-success"

                                  : lead.status === "Lost"
                                  ? "bg-danger"

                                  : lead.status === "Proposal Sent"
                                  ? "bg-warning text-dark"

                                  : "bg-primary"
                              }`}
                            >

                              {lead.status}

                            </span>

                          </td>

                          <td>

                            {new Date(
                              lead.createdAt
                            ).toLocaleDateString()}

                          </td>

                        </tr>

                      ))

                  ) : (

                    <tr>

                      <td
                        colSpan={5}
                        className="text-center text-muted py-4"
                      >

                        No Leads Found

                      </td>

                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;