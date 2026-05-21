import {

  useEffect,
  useState,

} from "react";

import {

  useParams,

} from "react-router-dom";

import API from "../services/api";

import Navbar from "../components/Navbar";

function ViewLead() {

  const { id } =
    useParams();

  const [lead,
    setLead] =
    useState<any>({});

  useEffect(() => {

    fetchLead();

  }, []);

  const fetchLead =
    async () => {

    const res =
      await API.get(
        "/leads"
      );

    const singleLead =
      res.data.find(
        (item: any) =>
          item._id === id
      );

    setLead(
      singleLead
    );
  };

  return (

    <div>

      <Navbar />

      <div className="container mt-4 w-50">

        <div className="card shadow">

          <div className="card-body">

            <h3 className="mb-4">

              Lead Details

            </h3>

            <p>
              <strong>Name:</strong>
              {" "}
              {lead.full_name}
            </p>

            <p>
              <strong>Phone:</strong>
              {" "}
              {lead.phone}
            </p>

            <p>
              <strong>Email:</strong>
              {" "}
              {lead.email}
            </p>

            <p>
              <strong>Location:</strong>
              {" "}
              {lead.location}
            </p>

            <p>
              <strong>Property Type:</strong>
              {" "}
              {lead.property_type}
            </p>

            <p>
              <strong>System Size:</strong>
              {" "}
              {lead.system_size}
              {" "}
              kW
            </p>

            <p>
              <strong>Source:</strong>
              {" "}
              {lead.source}
            </p>

            <p>
              <strong>Status:</strong>
              {" "}
              {lead.status}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewLead;