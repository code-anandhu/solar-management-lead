import {

  useEffect,
  useState,

} from "react";

import Navbar from "../components/Navbar";

import API from "../services/api";

import LeadTable from "../components/LeadTable";

import FilterBar from "../components/FilterBar";

function Leads() {

  // STATES

  const [leads,
    setLeads] =
    useState<any[]>([]);

  const [filteredLeads,
    setFilteredLeads] =
    useState<any[]>([]);

  // FILTER STATES

  const [statusFilter,
    setStatusFilter] =
    useState("");

  const [locationFilter,
    setLocationFilter] =
    useState("");

  const [startDate,
    setStartDate] =
    useState("");

  const [endDate,
    setEndDate] =
    useState("");

  // FETCH LEADS

  const fetchLeads =
    async () => {

    try {

      const res =
        await API.get(
          "/leads"
        );

      setLeads(
        res.data
      );

      setFilteredLeads(
        res.data
      );

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchLeads();

  }, []);

  // DELETE LEAD

  const handleDelete =
    async (
      id: string
    ) => {

    try {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this lead?"
        );

      if (!confirmDelete)
        return;

      await API.delete(
        `/leads/${id}`
      );

      fetchLeads();

    } catch (error) {

      console.log(error);
    }
  };

  // UPDATE STATUS

  const handleStatusChange =
    async (
      id: string,
      status: string
    ) => {

    try {

      await API.put(
        `/leads/${id}`,
        { status }
      );

      fetchLeads();

    } catch (error) {

      console.log(error);
    }
  };

  // SEARCH FILTER

  const handleSearch =
    () => {

    let updatedLeads =
      [...leads];

    // STATUS FILTER

    if (statusFilter) {

      updatedLeads =
        updatedLeads.filter(
          (lead) =>
            lead.status ===
            statusFilter
        );
    }

    // LOCATION FILTER

    if (locationFilter) {

      updatedLeads =
        updatedLeads.filter(
          (lead) =>
            lead.location
              ?.toLowerCase()
              .includes(
                locationFilter.toLowerCase()
              )
        );
    }

    // DATE FILTER

    if (
      startDate &&
      endDate
    ) {

      updatedLeads =
        updatedLeads.filter(
          (lead) => {

          const leadDate =
            new Date(
              lead.createdAt
            );

          return (

            leadDate >=
            new Date(
              startDate
            ) &&

            leadDate <=
            new Date(
              endDate
            )
          );
        });
    }

    setFilteredLeads(
      updatedLeads
    );
  };

  // CLEAR FILTERS

  const handleClear =
    () => {

    setStatusFilter("");

    setLocationFilter("");

    setStartDate("");

    setEndDate("");

    setFilteredLeads(
      leads
    );
  };

  return (

    <div className="bg-light min-vh-100">

      <Navbar />

      <div className="container py-4">

        {/* PAGE HEADER */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2 className="fw-bold mb-1">

              Leads Management

            </h2>

            <p className="text-muted mb-0">

              Manage and track all solar leads

            </p>

          </div>

        </div>

        {/* FILTER BAR */}

        <FilterBar

          statusFilter={
            statusFilter
          }

          setStatusFilter={
            setStatusFilter
          }

          locationFilter={
            locationFilter
          }

          setLocationFilter={
            setLocationFilter
          }

          startDate={
            startDate
          }

          setStartDate={
            setStartDate
          }

          endDate={
            endDate
          }

          setEndDate={
            setEndDate
          }

          handleSearch={
            handleSearch
          }

          handleClear={
            handleClear
          }

        />

        {/* LEADS TABLE */}

        <LeadTable

          leads={
            filteredLeads
          }

          handleDelete={
            handleDelete
          }

          handleStatusChange={
            handleStatusChange
          }

        />

      </div>

    </div>
  );
}

export default Leads;