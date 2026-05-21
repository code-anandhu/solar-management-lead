import { useState } from "react";

import Navbar from "../components/Navbar";

import API from "../services/api";

import { useNavigate } from "react-router-dom";

function AddLead() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({

      full_name: "",

      phone: "",

      email: "",

      location: "",

      property_type: "",

      system_size: "",

      source: "",

      status: "New Lead",
    });

  const [errors, setErrors] =
    useState<any>({});

  // HANDLE CHANGE

  const handleChange = (
    e: any
  ) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // VALIDATION

  const validateForm = () => {

    let newErrors: any = {};

    if (!formData.full_name.trim()) {

      newErrors.full_name =
        "Full Name is required";
    }

    if (!formData.phone) {

      newErrors.phone =
        "Phone Number is required";

    } else if (
      !/^[0-9]{10}$/.test(
        formData.phone
      )
    ) {

      newErrors.phone =
        "Phone must be 10 digits";
    }

    if (!formData.email) {

      newErrors.email =
        "Email is required";

    } else if (
      !/\S+@\S+\.\S+/.test(
        formData.email
      )
    ) {

      newErrors.email =
        "Invalid Email Format";
    }

    if (!formData.location) {

      newErrors.location =
        "Location is required";
    }

    if (!formData.property_type) {

      newErrors.property_type =
        "Select Property Type";
    }

    if (!formData.system_size) {

      newErrors.system_size =
        "System Size required";

    } else if (

      Number(
        formData.system_size
      ) < 1 ||

      Number(
        formData.system_size
      ) > 100

    ) {

      newErrors.system_size =
        "Range must be 1-100";
    }

    if (!formData.source) {

      newErrors.source =
        "Select Source";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  // SUBMIT

  const handleSubmit = async (
    e: any
  ) => {

    e.preventDefault();

    if (!validateForm())
      return;

    try {

      await API.post(
        "/leads",
        formData
      );

      alert(
        "Lead Added Successfully"
      );

      setFormData({

        full_name: "",

        phone: "",

        email: "",

        location: "",

        property_type: "",

        system_size: "",

        source: "",

        status: "New Lead",
      });

      navigate("/leads");

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Add Lead"
      );
    }
  };

  return (

    <div>

      <Navbar />

      <div className="container mt-3 w-25">

        <div className="card shadow-sm">

          <div className="card-body p-3">

            <h5 className="fw-bold mb-3">

              Add New Lead

            </h5>

            <form
              onSubmit={
                handleSubmit
              }
            >

              {/* FULL NAME */}

              <div className="mb-3">

                <label className="form-label small">

                  Full Name

                </label>

                <input
                  type="text"
                  name="full_name"
                  className="form-control form-control-sm"
                  value={
                    formData.full_name
                  }
                  onChange={
                    handleChange
                  }
                />

                {errors.full_name && (

                  <small className="text-danger">

                    {errors.full_name}

                  </small>
                )}

              </div>

              {/* PHONE */}

              <div className="mb-3">

                <label className="form-label small">

                  Phone

                </label>

                <input
                  type="text"
                  name="phone"
                  className="form-control form-control-sm"
                  value={
                    formData.phone
                  }
                  onChange={
                    handleChange
                  }
                />

                {errors.phone && (

                  <small className="text-danger">

                    {errors.phone}

                  </small>
                )}

              </div>

              {/* EMAIL */}

              <div className="mb-3">

                <label className="form-label small">

                  Email

                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control form-control-sm"
                  value={
                    formData.email
                  }
                  onChange={
                    handleChange
                  }
                />

                {errors.email && (

                  <small className="text-danger">

                    {errors.email}

                  </small>
                )}

              </div>

              {/* LOCATION */}

              <div className="mb-3">

                <label className="form-label small">

                  Location

                </label>

                <input
                  type="text"
                  name="location"
                  className="form-control form-control-sm"
                  value={
                    formData.location
                  }
                  onChange={
                    handleChange
                  }
                />

              </div>

              {/* PROPERTY TYPE */}

              <div className="mb-3">

                <label className="form-label small">

                  Property Type

                </label>

                <select
                  name="property_type"
                  className="form-select form-select-sm"
                  value={
                    formData.property_type
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="">
                    Select
                  </option>

                  <option value="Residential">
                    Residential
                  </option>

                  <option value="Commercial">
                    Commercial
                  </option>

                  <option value="Industrial">
                    Industrial
                  </option>

                </select>

              </div>

              {/* SYSTEM SIZE */}

              <div className="mb-3">

                <label className="form-label small">

                  System Size

                </label>

                <input
                  type="number"
                  name="system_size"
                  className="form-control form-control-sm"
                  value={
                    formData.system_size
                  }
                  onChange={
                    handleChange
                  }
                />

              </div>

              {/* SOURCE */}

              <div className="mb-4">

                <label className="form-label small">

                  Source

                </label>

                <select
                  name="source"
                  className="form-select form-select-sm"
                  value={
                    formData.source
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="">
                    Select
                  </option>

                  <option value="Website">
                    Website
                  </option>

                  <option value="Referral">
                    Referral
                  </option>

                  <option value="Walk-in">
                    Walk-in
                  </option>

                  <option value="Social Media">
                    Social Media
                  </option>

                </select>

              </div>

              <button className="btn btn-success btn-sm w-100">

                Add Lead

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddLead;