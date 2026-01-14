import { useEffect, useState } from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  Typography,
  TextField,
} from "@mui/material";
import "../App.css";
import axios from "axios";

const Home = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ EmpName: "", designation: "", empId: "" });

  const BASE_URL = "http://localhost:3001";

  // ------------------- GET DATA -------------------
  const fetchData = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/get`);
      setData(res.data);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ------------------- DELETE -------------------
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${BASE_URL}/delete/${id}`);
      if (res.data.message === "Employee deleted") {
        setData(data.filter((item) => item._id !== id));
      }
    } catch (err) {
      console.error("Error deleting:", err);
    }
  };

  // ------------------- START EDIT -------------------
  const handleEditClick = (val) => {
    setEditId(val._id);
    setEditData({ EmpName: val.EmpName, designation: val.designation, empId: val.empId });
  };

  // ------------------- SAVE UPDATE -------------------
  const handleSave = async () => {
    try {
      const res = await axios.put(`${BASE_URL}/update/${editId}`, editData);
      if (res.data.data) {
        setData(data.map((item) => (item._id === editId ? res.data.data : item)));
        setEditId(null);
      }
    } catch (err) {
      console.error("Error updating:", err);
    }
  };

  // ------------------- CANCEL EDIT -------------------
  const handleCancel = () => {
    setEditId(null);
    setEditData({ EmpName: "", designation: "", empId: "" });
  };

  return (
    <div className="Mar">
      <Grid container spacing={6}>
        {data.map((val) => (
          <Grid item xs={12} sm={6} md={4} key={val._id}>
            <Card
              sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "450px", 
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                {/* ---------- IMAGE ---------- */}
                <img
                  src={val.img_url || "https://via.placeholder.com/300x200"}
                  style={{
                    width: "100%",
                    height: "400px",       
                    objectFit: "cover",    
                    borderRadius: "4px",
                    marginBottom: "10px",
                  }}
                  alt="image"
                />

                {/* ---------- EDIT MODE ---------- */}
                {editId === val._id ? (
                  <>
                    <TextField
                      label="Name"
                      fullWidth
                      margin="dense"
                      value={editData.EmpName}
                      onChange={(e) =>
                        setEditData({ ...editData, EmpName: e.target.value })
                      }
                    />
                    <TextField
                      label="Designation"
                      fullWidth
                      margin="dense"
                      value={editData.designation}
                      onChange={(e) =>
                        setEditData({ ...editData, designation: e.target.value })
                      }
                    />
                    <TextField
                      label="Emp ID"
                      fullWidth
                      margin="dense"
                      value={editData.empId}
                      onChange={(e) =>
                        setEditData({ ...editData, empId: e.target.value })
                      }
                    />
                  </>
                ) : (
                  <>
                    <Typography gutterBottom variant="h5">
                      {val.EmpName}
                    </Typography>
                    <Typography component="div">{val.designation}</Typography>
                    <Typography component="div">{val.empId}</Typography>
                  </>
                )}
              </CardContent>

              <CardActions sx={{ justifyContent: "center" }}>
                {editId === val._id ? (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="secondary"
                      onClick={handleCancel}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="secondary"
                      onClick={() => handleDelete(val._id)}
                    >
                      Delete
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      onClick={() => handleEditClick(val)}
                    >
                      Update
                    </Button>
                  </>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Home;
