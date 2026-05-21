import { Link } from "react-router-dom";

function LeadTable({

  leads,

  handleDelete,

  handleStatusChange,

}: any) {

  return (

    <div
      className="card border-0 shadow-sm"
      style={{
        borderRadius: "14px",
      }}
    >

      <div className="card-body">

        <div className="table-responsive">

          <table className="table table-hover align-middle">

            {/* TABLE HEADER */}

            <thead
              className="table-dark"
            >

              <tr>

                <th>Name</th>

                <th>Phone</th>

                <th>Email</th>

                <th>Location</th>

                <th>Status</th>

                <th>Date Created</th>

                <th className="text-center">

                  Actions

                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}

            <tbody>

              {leads.length > 0 ? (

                leads.map(
                  (lead: any) => (

                    <tr
                      key={lead._id}
                    >

                      {/* NAME */}

                      <td className="fw-semibold">

                        {lead.full_name}

                      </td>

                      {/* PHONE */}

                      <td>

                        {lead.phone}

                      </td>

                      {/* EMAIL */}

                      <td>

                        {lead.email}

                      </td>

                      {/* LOCATION */}

                      <td>

                        {lead.location}

                      </td>

                      {/* STATUS */}

                      <td style={{ width: "220px" }}>

                        <select

                          className="form-select form-select-sm"

                          value={lead.status}

                          onChange={(e) =>

                            handleStatusChange(

                              lead._id,

                              e.target.value
                            )
                          }

                          style={{
                            borderRadius: "8px",
                          }}
                        >

                          <option value="New Lead">

                            New Lead

                          </option>

                          <option value="Contacted">

                            Contacted

                          </option>

                          <option value="Site Visit Scheduled">

                            Site Visit Scheduled

                          </option>

                          <option value="Proposal Sent">

                            Proposal Sent

                          </option>

                          <option value="Won">

                            Won

                          </option>

                          <option value="Lost">

                            Lost

                          </option>

                        </select>

                      </td>

                      {/* DATE */}

                      <td>

                        {new Date(
                          lead.createdAt
                        ).toLocaleDateString()}

                      </td>

                      {/* ACTION BUTTONS */}

                      <td>

                        <div className="d-flex gap-2 justify-content-center">

                          {/* VIEW */}

                          <Link
                            to={`/view/${lead._id}`}
                            className="btn btn-info btn-sm text-white"
                            style={{
                              borderRadius: "8px",
                              minWidth: "65px",
                            }}
                          >

                            View

                          </Link>

                          {/* EDIT */}

                          <Link
                            to={`/edit/${lead._id}`}
                            className="btn btn-warning btn-sm text-dark"
                            style={{
                              borderRadius: "8px",
                              minWidth: "65px",
                            }}
                          >

                            Edit

                          </Link>

                          {/* DELETE */}

                          <button

                            className="btn btn-danger btn-sm"

                            onClick={() =>

                              handleDelete(
                                lead._id
                              )
                            }

                            style={{
                              borderRadius: "8px",
                              minWidth: "70px",
                            }}
                          >

                            Delete

                          </button>

                        </div>

                      </td>

                    </tr>
                  ))

              ) : (

                <tr>

                  <td
                    colSpan={7}
                    className="text-center py-5 text-muted"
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
  );
}

export default LeadTable;