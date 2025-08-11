// src/pages/ProfileScreen.jsx
import React, { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";
import { Prev } from "react-bootstrap/esm/PageItem";

const ProfileScreen = () => {
    const { auth, updateUser, fetchUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        username:"",
        email:"",
        password:"",
    });
    
    useEffect(()=>{
        if(auth?.user){ // Only run if user is logged in and we have their data
            setForm({ 
                username:auth.user.username || "",
                email:auth.user.email || "",
                password:"",
            });
        }
    },[auth]); //  Runs when auth changes (e.g., after login or refresh)


    const handleChange = (e) => {
        setForm(prev=> ({...prev, [e.target.name]: e.target.value, }));
    };

const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
        await axios.put("/api/users/me/updateprofile", form, {
        headers: {
            Authorization: `Bearer ${auth.accessToken}`,
        },
        withCredentials: true,
        });

        // ✅ Get fresh data from backend
        await fetchUser();

        setSuccess("Profile updated successfully!");
        setForm((prev) => ({ ...prev, password: "" }));
    } catch (err) {
        console.error("Profile update failed.", err);
        setError("Error updating profile.");
    } finally {
        setLoading(false);
    }
};

    

    return (
        <div className="container mt-4">
        <h2>Update Profile</h2>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
            <Form.Group controlId="username" className="mt-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
                type="text"
                name="username"
                placeholder="Enter new username"
                value={form.username}
                // onChange={(e) => setForm({ ...form, username: e.target.value })}
                onChange={handleChange}
            />
            </Form.Group>

            <Form.Group controlId="email" className="mt-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
                type="email"
                name="email"
                placeholder="Enter new email"
                value={form.email}
                // onChange={(e) => setForm({ ...form, email: e.target.value })}
                onChange={handleChange}
            />
            </Form.Group>

            <Form.Group controlId="password" className="mt-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
                type="password"
                name="password"
                placeholder="Enter new password"
                value={form.password }
                onChange={handleChange}
            />
            </Form.Group>

            <Button type="submit" variant="primary" className="mt-4" disabled={loading}>
            {loading ? <Spinner animation="border" size="sm" /> : "Update Profile"}
            </Button>
        </Form>
        </div>
    );
};

export default ProfileScreen;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useAuth } from "../context/AuthContext";

// const ProfileScreen = () => {
//     const { auth, updateUser } = useAuth();

//     const [name, setName] = useState(auth?.username || "");
//     const [email, setEmail] = useState(auth?.email || "");
//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");

//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     // Fetch profile only if not already in context
//     useEffect(() => {
//         const fetchProfile = async () => {
//         if (!auth?.accessToken) {
//             setError("Not logged in");
//             return;
//         }

//         // If we already have name/email, skip API call
//         if (auth?.username && auth?.email) return;

//         try {
//             setLoading(true);
//             const { data } = await axios.get("http://localhost:8000/api/users/me", {
//             headers: { Authorization: `Bearer ${auth.accessToken}` },
//             });

//             setName(data?.username || "");
//             setEmail(data?.email || "");
//         } catch (err) {
//             setError(err.response?.data?.message || "Error loading profile");
//         } finally {
//             setLoading(false);
//         }
//         };

//         fetchProfile();
//     }, [auth]);

//     // Handle form submit
//     const submitHandler = async (e) => {
//         e.preventDefault();

//         if (password !== confirmPassword) {
//         setError("Passwords do not match");
//         return;
//         }

//         if (!auth?.accessToken) {
//         setError("Not logged in");
//         return;
//         }

//         try {
//         setLoading(true);
//         setError("");

//         const { data } = await axios.put(
//             "http://localhost:8000/api/users/me/updateprofile",
//             { name, email, ...(password ? { password } : {}) },
//             {
//             headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${auth.accessToken}`,
//             },
//             }
//         );

//         // Update Auth Context
//         updateUser({
//             ...auth,
//             name: data.name,
//             email: data.email,
//         });

//         // Update localStorage so refresh keeps changes
//         localStorage.setItem(
//             "auth",
//             JSON.stringify({ ...auth, name: data.name, email: data.email })
//         );

//         alert("Profile updated successfully");
//         } catch (err) {
//         setError(err.response?.data?.message || "Error updating profile");
//         } finally {
//         setLoading(false);
//         }
//     };

//     return (
//         <div className="profile-screen">
//         <h2>My Profile</h2>

//         {error && <p style={{ color: "red" }}>{error}</p>}
//         {loading && <p>Loading...</p>}

//         <form onSubmit={submitHandler}>
//             <div>
//             <label>Name</label>
//             <input
//                 type="text"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             />
//             </div>

//             <div>
//             <label>Email Address</label>
//             <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//             />
//             </div>

//             <div>
//             <label>Password</label>
//             <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//             />
//             </div>

//             <div>
//             <label>Confirm Password</label>
//             <input
//                 type="password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//             />
//             </div>

//             <button type="submit">Update</button>
//         </form>
//         </div>
//     );
// };

// export default ProfileScreen;
