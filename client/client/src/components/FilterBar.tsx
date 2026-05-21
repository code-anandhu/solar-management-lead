function FilterBar({

  statusFilter,
  setStatusFilter,

  locationFilter,
  setLocationFilter,

  startDate,
  setStartDate,

  endDate,
  setEndDate,

  handleSearch,
  handleClear,

}: any) {

  return (

    <div
      className="card border-0 shadow-sm mb-4"
      style={{
        borderRadius: "14px",
      }}
    >

      <div className="card-body py-3">

        <div className="row g-3 align-items-end">

          {/* STATUS */}

          <div className="col-md-3">

            <label className="form-label fw-semibold small text-muted">

              Status

            </label>

            <select
              className="form-select form-select-sm"
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              style={{
                borderRadius: "10px",
              }}
            >

              <option value="">
                All Status
              </option>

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

          </div>

          {/* LOCATION */}

          <div className="col-md-3">

            <label className="form-label fw-semibold small text-muted">

              Location

            </label>

            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search location..."
              value={locationFilter}
              onChange={(e) =>
                setLocationFilter(
                  e.target.value
                )
              }
              style={{
                borderRadius: "10px",
              }}
            />

          </div>

          {/* START DATE */}

          <div className="col-md-2">

            <label className="form-label fw-semibold small text-muted">

              Start Date

            </label>

            <input
              type="date"
              className="form-control form-control-sm"
              value={startDate}
              onChange={(e) =>
                setStartDate(
                  e.target.value
                )
              }
              style={{
                borderRadius: "10px",
              }}
            />

          </div>

          {/* END DATE */}

          <div className="col-md-2">

            <label className="form-label fw-semibold small text-muted">

              End Date

            </label>

            <input
              type="date"
              className="form-control form-control-sm"
              value={endDate}
              onChange={(e) =>
                setEndDate(
                  e.target.value
                )
              }
              style={{
                borderRadius: "10px",
              }}
            />

          </div>

          {/* BUTTONS */}

          <div className="col-md-2">

            <div className="d-flex gap-2">

              <button
                className="btn btn-primary btn-sm w-100"
                onClick={
                  handleSearch
                }
                style={{
                  borderRadius: "10px",
                  fontWeight: "600",
                }}
              >

                Search

              </button>

              <button
                className="btn btn-light border btn-sm w-100"
                onClick={
                  handleClear
                }
                style={{
                  borderRadius: "10px",
                  fontWeight: "600",
                }}
              >

                Clear

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default FilterBar;