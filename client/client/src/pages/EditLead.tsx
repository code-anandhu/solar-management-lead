import {

  useEffect,
  useState,

} from "react";

import {

  useNavigate,
  useParams,

} from "react-router-dom";

import API from "../services/api";

import Navbar from "../components/Navbar";

function EditLead() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState<any>({

      full_name: "",
      phone: "",
      email: "",
      location: "",
    });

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

    setFormData(
      singleLead
    );
  };

  const handleChange =
    (e: any) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (
      e: any
    ) => {

    e.preventDefault();

    await API.put(

      `/leads/${id}`,

      formData
    );

    alert(
      "Lead Updated"
    );

    navigate("/leads");
  };

  return (

    <div>

      <Navbar />

      <div className="container mt-4 w-25">

        <div className="card shadow">

          <div className="card-body">

            <h3 className="mb-4">

              Edit Lead

            </h3>

            <form
              onSubmit={
                handleSubmit
              }
            >

              <input
                type="text"
                name="full_name"
                className="form-control mb-3"
                value={
                  formData.full_name || ""
                }
                onChange={
                  handleChange
                }
                placeholder="Name"
              />

              <input
                type="text"
                name="phone"
                className="form-control mb-3"
                value={
                  formData.phone || ""
                }
                onChange={
                  handleChange
                }
                placeholder="Phone"
              />

              <input
                type="email"
                name="email"
                className="form-control mb-3"
                value={
                  formData.email || ""
                }
                onChange={
                  handleChange
                }
                placeholder="Email"
              />

              <input
                type="text"
                name="location"
                className="form-control mb-3"
                value={
                  formData.location || ""
                }
                onChange={
                  handleChange
                }
                placeholder="Location"
              />

              <button className="btn btn-warning w-100">

                Update Lead

              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditLead;